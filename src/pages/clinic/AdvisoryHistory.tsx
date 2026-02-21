import React, { useState } from 'react';
import DoctorLayout from '../../components/layout/DoctorLayout';
import { mockMedicalAdvisories, mockClinicalCases } from '../../mocks/clinical-mock-data';

export default function AdvisoryHistory() {
    const [filter, setFilter] = useState<'all' | 'pending' | 'acknowledged'>('all');

    const advisories = mockMedicalAdvisories.filter(a => {
        if (filter === 'pending') return a.followUpStatus === 'pending';
        if (filter === 'acknowledged') return a.followUpStatus !== 'pending';
        return true;
    });

    const getSeverityStyle = (s: string) => {
        switch (s) {
            case 'red': return { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' };
            case 'orange': return { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' };
            case 'yellow': return { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-200' };
            default: return { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' };
        }
    };

    return (
        <DoctorLayout title="Advisory & Response History">
            <div className="max-w-5xl mx-auto space-y-6">

                {/* Filter Bar */}
                <div className="flex bg-white rounded-xl border border-slate-200 p-1 w-fit">
                    {(['all', 'pending', 'acknowledged'] as const).map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-4 py-2 text-xs font-bold rounded-lg capitalize transition-all ${filter === f ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 hover:bg-slate-50'}`}>
                            {f}
                        </button>
                    ))}
                </div>

                {/* Advisory List */}
                <div className="space-y-4">
                    {advisories.map(adv => {
                        const sc = getSeverityStyle(adv.severity);
                        const linkedCase = mockClinicalCases.find(c => c.id === adv.caseId);

                        return (
                            <div key={adv.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition-shadow">
                                {/* Header */}
                                <div className="p-5 flex items-start justify-between border-b border-slate-50 bg-slate-50/30">
                                    <div className="flex gap-4">
                                        <div className={`mt-1 p-2 rounded-lg h-fit ${sc.bg} ${sc.text}`}>
                                            <i className="ri-file-shield-2-line text-xl"></i>
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-800 text-lg">{adv.identifiedDisease}</h3>
                                            <div className="flex items-center gap-2 mt-1">
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${sc.bg} ${sc.text} ${sc.border}`}>
                                                    {adv.severity} Severity
                                                </span>
                                                <span className="text-[10px] text-slate-400 font-mono">ID: {adv.traceId}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-bold text-slate-600 shadow-sm">
                                            <i className="ri-calendar-check-line"></i>
                                            {new Date(adv.issuedAt).toLocaleDateString()}
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

                                    {/* Detailed Pipeline */}
                                    <div className="lg:col-span-2 space-y-4">
                                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest">Communication Pipeline</h4>
                                        <div className="relative flex items-center justify-between z-10">
                                            {/* Progress Line */}
                                            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-100 -z-10"></div>

                                            {[
                                                { label: 'Case Reported', icon: 'ri-file-list-3-line', done: true, info: linkedCase?.village || '—' },
                                                { label: 'Advisory Issued', icon: 'ri-stethoscope-line', done: adv.isApproved, info: 'By You' },
                                                { label: 'ASHA Notified', icon: 'ri-notification-3-line', done: adv.sentToAsha, info: adv.ashaAcknowledgedAt ? 'Ack.' : 'Pending' },
                                                { label: 'Community Alert', icon: 'ri-broadcast-line', done: !!adv.communityAlertSentAt, info: adv.communityDeliveryRate ? `${adv.communityDeliveryRate}% Reach` : '—' },
                                            ].map((step, i) => (
                                                <div key={i} className="flex flex-col items-center bg-white px-2">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 border-2 ${step.done ? 'bg-teal-50 border-teal-500 text-teal-600' : 'bg-slate-50 border-slate-200 text-slate-300'}`}>
                                                        <i className={`${step.icon} text-sm`}></i>
                                                    </div>
                                                    <p className={`text-[9px] font-bold uppercase ${step.done ? 'text-slate-700' : 'text-slate-300'}`}>{step.label}</p>
                                                    <p className="text-[9px] text-slate-400">{step.info}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Stats Grid */}
                                    <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="text-center">
                                                <p className="text-2xl font-black text-slate-800">{linkedCase?.totalPatients || '—'}</p>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase">Patients Impacted</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-2xl font-black text-slate-800">{adv.communityResponseRate || '—'}%</p>
                                                <p className="text-[9px] font-bold text-slate-400 uppercase">Response Rate</p>
                                            </div>
                                        </div>
                                        <button className="w-full mt-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-lg hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-all flex items-center justify-center gap-2">
                                            <i className="ri-file-pdf-line"></i> Download Report
                                        </button>
                                    </div>
                                </div>
                            </div>
                        );
                    })}

                    {advisories.length === 0 && (
                        <div className="text-center py-12 text-slate-400 bg-white rounded-2xl border border-dashed border-slate-200">
                            <i className="ri-inbox-archive-line text-4xl mb-2 opacity-50"></i>
                            <p className="text-sm font-medium">No advisories found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </DoctorLayout>
    );
}
