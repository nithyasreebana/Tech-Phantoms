import React from 'react';
import { useAuth } from '../../context/AuthContext';
import CommunityLayout from '../../components/layout/CommunityLayout';

interface Alert {
    id: string;
    title: string;
    riskLevel: 'Low' | 'Medium' | 'High';
    issueType: string;
    advisory: string;
    startDate: string;
    endDate: string;
    location: string;
    source?: string;
}

export default function AlertsPage() {
    const { user } = useAuth();

    const allAlerts: Alert[] = [
        {
            id: 'a1',
            title: 'Water Turbidity Warning',
            riskLevel: 'Medium',
            issueType: 'Water Quality',
            advisory: 'Community well #2 shows high turbidity. PLEASE BOIL WATER for at least 5 minutes before drinking or cooking.',
            startDate: '2026-02-10',
            endDate: '2026-02-15',
            location: 'Majuli',
            source: 'System AI'
        },
        {
            id: 'a2',
            title: 'Seasonal Fever Spike',
            riskLevel: 'Low',
            issueType: 'Disease Outbreak',
            advisory: 'Small increase in fever cases in neighboring village. Use mosquito nets and maintain hand hygiene.',
            startDate: '2026-02-08',
            endDate: '2026-02-22',
            location: 'Majuli',
            source: 'District Health Office'
        },
        {
            id: 'asha-1',
            title: 'Pulse Polio Camp Tomorrow',
            riskLevel: 'High',
            issueType: 'Vaccination',
            advisory: 'All parents with children under 5 years must attend the camp at the Primary School. 9 AM - 4 PM.',
            startDate: '2026-02-19',
            endDate: '2026-02-20',
            location: 'Majuli',
            source: 'ASHA: Smt. Lakshmi Devi'
        }
    ];

    const filteredAlerts = allAlerts.filter(a => a.location === user?.profile?.village || a.location === user?.profile?.district || 'Majuli');

    const getRiskConfig = (level: string) => {
        switch (level) {
            case 'High': return {
                border: 'border-red-500',
                badge: 'gov-badge-red',
                icon: 'bg-red-100 text-red-600',
                advisory: 'bg-red-50 border-red-500',
                advisoryText: 'text-red-800'
            };
            case 'Medium': return {
                border: 'border-amber-500',
                badge: 'gov-badge-amber',
                icon: 'bg-amber-100 text-amber-600',
                advisory: 'bg-amber-50 border-amber-500',
                advisoryText: 'text-amber-900'
            };
            default: return {
                border: 'border-gov-green',
                badge: 'gov-badge-green',
                icon: 'bg-green-100 text-green-600',
                advisory: 'bg-green-50 border-green-500',
                advisoryText: 'text-green-900'
            };
        }
    };

    const getIssueIcon = (type: string) => {
        switch (type) {
            case 'Water Quality': return 'ri-drop-fill';
            case 'Disease Outbreak': return 'ri-virus-fill';
            case 'Vaccination': return 'ri-syringe-line';
            default: return 'ri-megaphone-fill';
        }
    };

    return (
        <CommunityLayout>
            <div className="space-y-5 animate-fadeIn">
                {/* Page Title */}
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Health Alerts</h1>
                    <p className="text-sm text-gray-500 mt-0.5">Active alerts and advisories for your area</p>
                </div>

                {filteredAlerts.length > 0 ? (
                    filteredAlerts.map((alert) => {
                        const cfg = getRiskConfig(alert.riskLevel);
                        return (
                            <div key={alert.id} className={`bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden border-l-4 ${cfg.border}`}>
                                <div className="p-5">
                                    {/* Alert Header */}
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${cfg.icon}`}>
                                                <i className={`${getIssueIcon(alert.issueType)} text-lg`}></i>
                                            </div>
                                            <div>
                                                <h3 className="text-base font-bold text-gray-900">{alert.title}</h3>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <span className={`gov-badge ${cfg.badge}`}>
                                                        {alert.riskLevel} Risk
                                                    </span>
                                                    <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide">• {alert.issueType}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="text-right shrink-0">
                                            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-1">Duration</p>
                                            <span className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 px-2 py-1 rounded-md">
                                                {alert.startDate} → {alert.endDate}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Advisory Box */}
                                    <div className={`border-l-4 p-4 rounded-r-lg mb-4 ${cfg.advisory}`}>
                                        <h4 className={`text-xs font-bold uppercase tracking-wide mb-2 flex items-center gap-2 ${cfg.advisoryText}`}>
                                            <i className="ri-shield-check-line"></i> Health Advisory
                                        </h4>
                                        <p className={`text-sm font-medium leading-relaxed ${cfg.advisoryText}`}>{alert.advisory}</p>
                                    </div>

                                    {/* Footer */}
                                    <div className="flex justify-between items-center pt-3 border-t border-gray-100">
                                        <div className="flex items-center gap-2 text-xs text-gray-500">
                                            <i className="ri-user-voice-line text-gov-blue"></i>
                                            <span>Source: <span className="font-semibold text-gray-700">{alert.source || 'System'}</span></span>
                                        </div>
                                        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gov-blue-50 border border-gray-200 hover:border-gov-blue-200 text-gray-600 hover:text-gov-blue text-xs font-semibold rounded-lg transition-all">
                                            <i className="ri-share-line"></i> Share with Family
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                ) : (
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-16 text-center">
                        <div className="w-16 h-16 bg-gov-blue-50 rounded-lg flex items-center justify-center mx-auto mb-4 text-gov-blue">
                            <i className="ri-shield-check-line text-3xl"></i>
                        </div>
                        <h3 className="text-gray-900 font-bold text-lg">Area is Safe</h3>
                        <p className="text-gray-500 text-sm mt-1 max-w-xs mx-auto">No active health alerts or warnings found for your current location.</p>
                    </div>
                )}

                {/* Info Panel */}
                <div className="gov-action-panel">
                    <div className="flex items-start gap-4">
                        <div className="w-10 h-10 bg-white/15 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="ri-broadcast-line text-xl"></i>
                        </div>
                        <div>
                            <h3 className="font-bold text-base mb-1">How alerts are generated?</h3>
                            <p className="text-white/70 text-sm leading-relaxed">
                                Our AI analyzes thousands of community reports and water quality data daily. When patterns indicate a potential risk, we issue verified alerts to help you stay safe.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </CommunityLayout>
    );
}
