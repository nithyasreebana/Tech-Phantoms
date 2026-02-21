import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Directive, DirectiveStatus, TargetScope } from '../types/directive-types';
import { useAuth } from './AuthContext';

interface CommunicationContextType {
    directives: Directive[];
    unreadCount: number;
    sendDirective: (data: Omit<Directive, 'id' | 'issuedAt' | 'recipients'>) => void;
    acknowledgeDirective: (directiveId: string) => void;
    completeDirective: (directiveId: string, report: string, photo?: string) => void;
    deleteDirective: (directiveId: string) => void;
}

const CommunicationContext = createContext<CommunicationContextType | undefined>(undefined);

// Initial Mock Data to seed the system
const INITIAL_DIRECTIVES: Directive[] = [
    {
        id: 'DIR-001',
        title: 'Emergency Water Testing Protocol',
        description: 'Large scale water testing required in all Nalgonda villages due to suspected contamination.',
        type: 'emergency',
        category: 'Instruction',
        priority: 'high',
        senderId: 'state-001',
        senderName: 'State Health Commissioner',
        senderRole: 'STATE_AUTHORITY',
        target: { level: 'DISTRICT', districts: ['Nalgonda'] },
        affectedArea: 'Nalgonda District',
        actionRequired: true,
        issuedAt: new Date(Date.now() - 3600000).toISOString(),
        recipients: [
            { id: 'dho-nalgonda', name: 'Nalgonda DHO', role: 'DHO', status: 'pending' }
        ]
    }
];

export const CommunicationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user } = useAuth();
    const [directives, setDirectives] = useState<Directive[]>(() => {
        const saved = localStorage.getItem('dharma_directives');
        return saved ? JSON.parse(saved) : INITIAL_DIRECTIVES;
    });

    useEffect(() => {
        localStorage.setItem('dharma_directives', JSON.stringify(directives));
    }, [directives]);

    // Calculate unread directives for the current user
    const unreadCount = directives.filter(d =>
        d.recipients.some(r => r.id === user?.id && r.status === 'pending')
    ).length;

    const sendDirective = (data: Omit<Directive, 'id' | 'issuedAt' | 'recipients'>) => {
        const newDirective: Directive = {
            ...data,
            id: `DIR-${Date.now()}`,
            issuedAt: new Date().toISOString(),
            recipients: [] // In a real app, logic would resolve target scope to specific users
        };

        // For simulation: Mock all relevant users receiving it
        // If target is DISTRICT, list all DHOs
        // If target is ASHA, list all ASHAs in that area
        // For simplicity in this mock, we just add the directive to the list
        // and users will filter it by their role/location in the UI

        setDirectives(prev => [newDirective, ...prev]);
    };

    const acknowledgeDirective = (directiveId: string) => {
        setDirectives(prev => prev.map(d => {
            if (d.id === directiveId) {
                return {
                    ...d,
                    recipients: d.recipients.map(r =>
                        r.id === user?.id ? { ...r, status: 'acknowledged' as DirectiveStatus, respondedAt: new Date().toISOString() } : r
                    )
                };
            }
            return d;
        }));
    };

    const completeDirective = (directiveId: string, report: string, photo?: string) => {
        setDirectives(prev => prev.map(d => {
            if (d.id === directiveId) {
                return {
                    ...d,
                    recipients: d.recipients.map(r =>
                        r.id === user?.id ? {
                            ...r,
                            status: 'completed' as DirectiveStatus,
                            respondedAt: new Date().toISOString(),
                            complianceReport: report,
                            compliancePhoto: photo
                        } : r
                    )
                };
            }
            return d;
        }));
    };

    const deleteDirective = (directiveId: string) => {
        setDirectives(prev => prev.filter(d => d.id !== directiveId));
    };

    return (
        <CommunicationContext.Provider value={{
            directives,
            unreadCount,
            sendDirective,
            acknowledgeDirective,
            completeDirective,
            deleteDirective
        }}>
            {children}
        </CommunicationContext.Provider>
    );
};

export const useCommunication = () => {
    const context = useContext(CommunicationContext);
    if (!context) {
        throw new Error('useCommunication must be used within a CommunicationProvider');
    }
    return context;
};
