
export type DirectivePriority = 'low' | 'medium' | 'high' | 'critical';
export type DirectiveStatus = 'pending' | 'acknowledged' | 'in_progress' | 'completed';
export type DirectiveType = 'order' | 'report_request' | 'campaign' | 'emergency';
export type DirectiveCategory = 'Advisory' | 'Alert' | 'Camp' | 'Policy' | 'Intervention' | 'Instruction';

export interface TargetScope {
    level: 'STATE' | 'DISTRICT' | 'BLOCK' | 'VILLAGE' | 'CLINIC' | 'ASHA';
    districts?: string[];
    blocks?: string[];
    villages?: string[];
    role?: string;
}

export interface Directive {
    id: string;
    title: string;
    description: string;
    type: DirectiveType;
    category: DirectiveCategory;
    priority: DirectivePriority;
    senderId: string;
    senderName: string;
    senderRole: string;
    target: TargetScope;
    affectedArea: string;
    actionRequired: boolean;
    recipients: {
        id: string;
        name: string;
        role: string;
        status: DirectiveStatus;
        respondedAt?: string;
        complianceReport?: string;
        compliancePhoto?: string;
    }[];
    issuedAt: string;
    dueDate?: string;
    attachments?: string[];
}
