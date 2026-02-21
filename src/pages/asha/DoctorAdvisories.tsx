
import React, { useState } from 'react';
import { mockMedicalAdvisories, mockClinicalCases } from '../../mocks/clinical-mock-data';

export default function DoctorAdvisories() {
    const [selectedTab, setSelectedTab] = useState<'doctor' | 'district'>('doctor');
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [broadcastSent, setBroadcastSent] = useState<Set<string>>(new Set());

    const advisories = mockMedicalAdvisories.filter(a => a.sentToAsha);
    const selected = advisories.find(a => a.id === selectedId);

    // Mock District Interventions Data
    const districtInterventions = [
        {
            id: 'di-1',
            type: 'Emergency Action',
            title: 'Immediate Chlorination Drive',
            source: 'District Health Officer',
            priority: 'High',
            village: 'Kothapeta',
            instructions: 'Distribute chlorine tablets to all households near the river bank. Conduct spot tests required.',
            issuedAt: '2026-02-18T10:00:00Z',
            status: 'Pending'
        },
        {
            id: 'di-2',
            type: 'Awareness Campaign',
            title: 'Dengue Prevention Rally',
            source: 'District Collector',
            priority: 'Medium',
            village: 'All Villages',
            instructions: 'Organize a rally with school children on Saturday. Posters will be delivered by Friday.',
            issuedAt: '2026-02-15T09:00:00Z',
            status: 'Completed'
        }
    ];

    const [selectedInterventionId, setSelectedInterventionId] = useState<string | null>(null);
    const selectedIntervention = districtInterventions.find(i => i.id === selectedInterventionId);

    const severityStyle = (s: string) => {
        switch (s) {
            case 'red': return 'bg-red-100 text-red-700';
            case 'orange': return 'bg-orange-100 text-orange-700';
            case 'yellow': return 'bg-amber-100 text-amber-700';
            default: return 'bg-emerald-100 text-emerald-700';
        }
    };

    const handleBroadcast = (id: string) => {
        setBroadcastSent(prev => new Set(prev).add(id));
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white p-4 lg:p-6">
            <div className="max-w-6xl mx-auto">
                <header className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-black text-slate-900">📋 Advisories & Interventions</h1>
                        <p className="text-sm text-slate-500 mt-1">Directives from Medical Officers and District Administration</p>
                    </div>

                    {/* Tab Switcher */}
                    <div className="bg-white p-1 rounded-xl shadow-sm border border-slate-200 flex">
                        <button
                            onClick={() => { setSelectedTab('doctor'); setSelectedId(null); }}
                            className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${selectedTab === 'doctor' ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                            <i className="ri-stethoscope-line"></i> Doctor Advisories
                        </button>
                        <button
                            onClick={() => { setSelectedTab('district'); setSelectedInterventionId(null); }}
                            className={`px-5 py-2.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${selectedTab === 'district' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50'}`}
                        >
                            <i className="ri-government-fill"></i> District Interventions
                        </button>
                    </div>
                </header>

                {selectedTab === 'doctor' ? (
                    // DOCTOR ADVISORIES VIEW
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                        {/* List */}
                        <div className="lg:col-span-2 space-y-3">
                            {advisories.map(adv => (
                                <div key={adv.id} onClick={() => setSelectedId(adv.id)}
                                    className={`bg-white rounded-2xl border p-5 cursor-pointer transition-all hover:shadow-md ${selectedId === adv.id ? 'border-teal-400 ring-2 ring-teal-100' : 'border-slate-200'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${severityStyle(adv.severity)}`}>{adv.severity} Priority</span>
                                        {(broadcastSent.has(adv.id) || adv.communityAlertSentAt) && (
                                            <span className="px-2 py-0.5 bg-green-100 text-green-700 text-[9px] font-bold rounded flex items-center gap-1"><i className="ri-check-double-line"></i> Sent</span>
                                        )}
                                    </div>
                                    <h3 className="font-bold text-slate-800 text-sm">{adv.identifiedDisease}</h3>
                                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{adv.summary}</p>
                                    <div className="flex justify-between mt-3 text-[10px] text-slate-400 font-medium">
                                        <span className="flex items-center gap-1"><i className="ri-user-medical-line"></i> {adv.doctorName}</span>
                                        <span>{new Date(adv.issuedAt).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Detail */}
                        <div className="lg:col-span-3">
                            {selected ? (
                                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-in fade-in slide-in-from-right-4">
                                    <div className="bg-slate-900 p-6 text-white relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-2 mb-2 opacity-80">
                                                <i className="ri-hospital-fill"></i>
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Medical Advisory</span>
                                            </div>
                                            <h2 className="text-2xl font-black tracking-tight">{selected.identifiedDisease}</h2>
                                            <p className="text-xs text-white/60 mt-1 font-medium">Issued by Dr. {selected.doctorName} • {selected.phcName}</p>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-6">
                                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                            <p className="text-sm text-slate-700 leading-relaxed font-medium">{selected.summary}</p>
                                        </div>

                                        <div className="bg-red-50 p-4 rounded-xl border-l-4 border-red-500">
                                            <p className="text-[10px] font-bold text-red-600 uppercase mb-1 flex items-center gap-1"><i className="ri-alert-fill"></i> Immediate Action</p>
                                            <p className="text-sm font-bold text-slate-800">{selected.immediateAction}</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 text-center md:text-left">Medical Protocol</p>
                                                <ul className="space-y-2">
                                                    {selected.recommendedMedicalSteps.map((s, i) => (
                                                        <li key={i} className="text-sm text-slate-700 flex items-start gap-3 bg-white border border-slate-100 p-2 rounded-lg">
                                                            <span className="w-5 h-5 bg-teal-100 text-teal-600 rounded flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                                                            {s}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-3 text-center md:text-left">Preventive Measures</p>
                                                <ul className="space-y-2">
                                                    {selected.preventiveMeasures.map((m, i) => (
                                                        <li key={i} className="flex items-center gap-2 text-sm text-slate-700 bg-white border border-slate-100 p-2 rounded-lg">
                                                            <i className="ri-shield-check-line text-green-500"></i>
                                                            {m}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>

                                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-start gap-3">
                                            <i className="ri-information-fill text-blue-500 mt-1"></i>
                                            <div>
                                                <p className="text-[10px] font-bold text-blue-600 uppercase mb-1">Referral Guidelines</p>
                                                <p className="text-sm text-slate-700">{selected.whenToVisitPhc}</p>
                                            </div>
                                        </div>

                                        <div className="border-t border-slate-100 pt-6">
                                            {broadcastSent.has(selected.id) || selected.communityAlertSentAt ? (
                                                <div className="py-4 bg-green-50 text-green-700 font-bold rounded-2xl text-center border border-green-200 flex flex-col items-center gap-1">
                                                    <div className="flex items-center gap-2">
                                                        <i className="ri-checkbox-circle-fill text-xl"></i>
                                                        <span>Advisory Broadcasted to Community</span>
                                                    </div>
                                                    {selected.communityDeliveryRate && <span className="text-xs opacity-80">{selected.communityDeliveryRate}% delivered • {selected.communityResponseRate}% responded</span>}
                                                </div>
                                            ) : (
                                                <button onClick={() => handleBroadcast(selected.id)}
                                                    className="w-full py-4 bg-teal-600 hover:bg-teal-700 text-white font-black rounded-2xl shadow-xl shadow-teal-200 transition-all active:scale-[0.99] flex items-center justify-center gap-2 text-sm group">
                                                    <i className="ri-broadcast-line text-lg group-hover:animate-pulse"></i>
                                                    Send Broadcast to Community
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 h-96 flex flex-col items-center justify-center text-center p-8">
                                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                                        <i className="ri-file-search-line text-2xl text-slate-300"></i>
                                    </div>
                                    <p className="font-bold text-slate-500">Select an advisory to view details</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    // DISTRICT INTERVENTIONS VIEW
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                        {/* List */}
                        <div className="lg:col-span-2 space-y-3">
                            {districtInterventions.map(item => (
                                <div key={item.id} onClick={() => setSelectedInterventionId(item.id)}
                                    className={`bg-white rounded-2xl border p-5 cursor-pointer transition-all hover:shadow-md ${selectedInterventionId === item.id ? 'border-indigo-500 ring-2 ring-indigo-100' : 'border-slate-200'}`}>
                                    <div className="flex justify-between items-start mb-2">
                                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase 
                                            ${item.priority === 'High' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {item.priority} Priority
                                        </span>
                                        <span className="text-[10px] font-bold text-slate-400">{new Date(item.issuedAt).toLocaleDateString()}</span>
                                    </div>
                                    <h3 className="font-bold text-slate-800 text-sm">{item.title}</h3>
                                    <p className="text-[11px] text-slate-500 mt-1">{item.type} • {item.village}</p>
                                    <div className="flex items-center gap-1 mt-3 text-[10px] text-indigo-600 font-bold">
                                        <i className="ri-government-line"></i> {item.source}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Detail */}
                        <div className="lg:col-span-3">
                            {selectedIntervention ? (
                                <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm animate-in fade-in slide-in-from-right-4">
                                    <div className="bg-indigo-600 p-6 text-white relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                                        <div className="relative z-10">
                                            <div className="flex items-center gap-2 mb-2 opacity-80">
                                                <i className="ri-government-line"></i>
                                                <span className="text-[10px] font-bold uppercase tracking-widest">Govt. Directive</span>
                                            </div>
                                            <h2 className="text-2xl font-black tracking-tight">{selectedIntervention.title}</h2>
                                            <p className="text-xs text-white/60 mt-1 font-medium">From {selectedIntervention.source} • Priority: {selectedIntervention.priority}</p>
                                        </div>
                                    </div>

                                    <div className="p-8 space-y-6">
                                        <div className="flex items-start gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
                                                <i className={`text-2xl ${selectedIntervention.type === 'Emergency Action' ? 'ri-alarm-warning-fill' : 'ri-megaphone-fill'}`}></i>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Instruction</p>
                                                <p className="text-base font-medium text-slate-800 leading-relaxed">{selectedIntervention.instructions}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Target Area</p>
                                                <p className="text-sm font-bold text-slate-800"><i className="ri-map-pin-line mr-1"></i> {selectedIntervention.village}</p>
                                            </div>
                                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Directve Status</p>
                                                <p className="text-sm font-bold text-slate-800"><i className="ri-loader-2-line mr-1"></i> {selectedIntervention.status}</p>
                                            </div>
                                        </div>

                                        <div className="flex gap-4 pt-4 border-t border-slate-100">
                                            <button className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
                                                <i className="ri-check-line mr-2"></i> Acknowledge & Act
                                            </button>
                                            <button className="px-5 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50">
                                                <i className="ri-question-line"></i> Query
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 h-96 flex flex-col items-center justify-center text-center p-8">
                                    <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                                        <i className="ri-government-line text-2xl text-slate-300"></i>
                                    </div>
                                    <p className="font-bold text-slate-500">Select a district intervention directive</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
