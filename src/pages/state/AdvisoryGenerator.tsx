import { useState } from 'react';
import AIMS_Dispatcher from '../../components/feature/AIMS_Dispatcher';
import { useCommunication } from '../../context/CommunicationContext';

const statusColors: Record<string, string> = { sent: 'bg-blue-100 text-blue-700', acknowledged: 'bg-amber-100 text-amber-700', implemented: 'bg-emerald-100 text-emerald-700' };

export default function AdvisoryGenerator() {
    const { directives } = useCommunication();
    const myAdvisories = directives.filter(d => d.senderRole === 'STATE_AUTHORITY');

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">Public Health Directives</h2>
                    <p className="text-sm text-slate-500 mt-1 uppercase tracking-widest font-bold">State Command & Control Center</p>
                </div>
                <div className="flex gap-2">
                    <div className="bg-gov-blue text-white px-4 py-2 rounded-xl border border-gov-blue-dark shadow-lg shadow-gov-blue/20">
                        <p className="text-xs font-black uppercase opacity-60 tracking-tighter">Total Active</p>
                        <p className="text-xl font-black">{myAdvisories.length}</p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Form Injection */}
                <div className="lg:col-span-3">
                    <AIMS_Dispatcher />
                </div>

                {/* Recent Advisories Tracking */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Tracking History</h3>
                        <div className="space-y-4">
                            {myAdvisories.length === 0 ? (
                                <p className="text-center py-10 text-slate-300 font-bold text-sm">No directives issued yet</p>
                            ) : (
                                myAdvisories.slice(0, 5).map(a => (
                                    <div key={a.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:bg-white hover:shadow-md transition-all group">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="font-mono font-black text-[9px] text-slate-300 group-hover:text-gov-blue transition-colors">{a.id}</span>
                                            <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${a.priority === 'critical' ? 'bg-red-100 text-red-600' : 'bg-gov-blue/10 text-gov-blue'
                                                }`}>
                                                {a.priority}
                                            </span>
                                        </div>
                                        <p className="font-bold text-slate-900 text-sm leading-tight mb-1">{a.title}</p>
                                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-tight">
                                            <span>{a.affectedArea}</span>
                                            <span>{new Date(a.issuedAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="bg-gov-blue-900 rounded-2xl p-6 text-white border border-black/20 overflow-hidden relative group">
                        <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-110 transition-transform duration-700">
                            <i className="ri-government-fill text-9xl"></i>
                        </div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-gov-saffron mb-2 leading-none">Compliance Hub</h4>
                        <p className="text-sm font-medium opacity-80 leading-relaxed">Authority interactions are logged with non-repudiation timestamps. All directives require digital acknowledgment by District Collectors.</p>
                        <button className="mt-4 text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all text-white hover:text-gov-saffron">
                            View Compliance Audit <i className="ri-arrow-right-line"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
