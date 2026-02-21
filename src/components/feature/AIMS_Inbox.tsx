import { useState } from 'react';
import { useCommunication } from '../../context/CommunicationContext';
import { useAuth } from '../../context/AuthContext';
import { Directive } from '../../types/directive-types';

export default function AIMS_Inbox() {
    const { directives, acknowledgeDirective, completeDirective } = useCommunication();
    const { user } = useAuth();
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [report, setReport] = useState('');

    // Filter directives based on target scope and user role/location
    // For the simulation, we show directives matching the user's role
    const myDirectives = directives.filter(d => {
        const isTargeted = d.target.level === user?.role ||
            (d.target.level === 'DISTRICT' && user?.role === 'DHO') ||
            (d.target.level === 'ASHA' && user?.role === 'ASHA_WORKER');
        return isTargeted;
    });

    const selected = myDirectives.find(d => d.id === selectedId);
    const myStatus = selected?.recipients.find(r => r.id === user?.id)?.status || 'pending';

    const handleAction = () => {
        if (!selected) return;
        if (myStatus === 'pending') {
            acknowledgeDirective(selected.id);
        } else if (myStatus === 'acknowledged' || myStatus === 'in_progress') {
            completeDirective(selected.id, report);
            setReport('');
            setSelectedId(null);
        }
    };

    const priorityColors = {
        critical: 'bg-red-100 text-red-700 border-red-200',
        high: 'bg-orange-100 text-orange-700 border-orange-200',
        medium: 'bg-blue-100 text-blue-700 border-blue-200',
        low: 'bg-slate-100 text-slate-700 border-slate-200'
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* List Section */}
            <div className="lg:col-span-2 space-y-4">
                <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm mb-4">
                    <h3 className="font-black text-slate-900 text-sm uppercase tracking-widest flex items-center gap-2">
                        <i className="ri-mail-download-line text-gov-blue"></i>
                        Official Communications
                    </h3>
                </div>

                {myDirectives.length === 0 ? (
                    <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center text-slate-400">
                        <i className="ri-inbox-archive-line text-4xl mb-2 opacity-20"></i>
                        <p className="font-bold text-sm">No active directives for your role</p>
                    </div>
                ) : (
                    myDirectives.map(d => (
                        <button
                            key={d.id}
                            onClick={() => setSelectedId(d.id)}
                            className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedId === d.id ? 'bg-gov-blue/5 border-gov-blue shadow-md scale-[1.02]' : 'bg-white border-slate-100 hover:border-slate-300'
                                }`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase border ${priorityColors[d.priority]}`}>
                                    {d.priority}
                                </span>
                                <span className="text-[10px] text-slate-400 font-bold">{new Date(d.issuedAt).toLocaleDateString()}</span>
                            </div>
                            <h4 className="font-bold text-slate-900 text-sm mb-1 leading-tight">{d.title}</h4>
                            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">From: {d.senderName}</p>

                            <div className="mt-3 flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${myStatus === 'completed' ? 'bg-gov-green' : 'bg-gov-saffron animate-pulse'
                                    }`}></div>
                                <span className="text-[10px] font-black uppercase text-slate-400">{myStatus}</span>
                            </div>
                        </button>
                    ))
                )}
            </div>

            {/* Detail Section */}
            <div className="lg:col-span-3">
                {selected ? (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-lg p-6 sticky top-4 animate-in fade-in slide-in-from-right duration-300">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-center gap-3">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${priorityColors[selected.priority]}`}>
                                    <i className={selected.priority === 'critical' ? 'ri-alert-fill' : 'ri-information-fill'}></i>
                                </div>
                                <div>
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{selected.category}</span>
                                    <h3 className="text-xl font-bold text-slate-900 leading-tight">{selected.title}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 mb-6">
                            <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-2">Directives:</p>
                            <p className="text-slate-700 leading-relaxed text-sm whitespace-pre-wrap">{selected.description}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                            <div className="p-3 bg-white border border-slate-100 rounded-xl">
                                <p className="text-[9px] font-black text-slate-400 uppercase">Sender</p>
                                <p className="text-xs font-bold text-slate-700">{selected.senderName}</p>
                                <p className="text-[8px] text-slate-400 uppercase">{selected.senderRole}</p>
                            </div>
                            <div className="p-3 bg-white border border-slate-100 rounded-xl">
                                <p className="text-[9px] font-black text-slate-400 uppercase">Affected area</p>
                                <p className="text-xs font-bold text-slate-700">{selected.affectedArea}</p>
                            </div>
                        </div>

                        {myStatus !== 'completed' && (
                            <div className="space-y-4">
                                {selected.actionRequired && myStatus === 'acknowledged' && (
                                    <div className="animate-in slide-in-from-top duration-300">
                                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Compliance Report / Observations</label>
                                        <textarea
                                            value={report}
                                            onChange={e => setReport(e.target.value)}
                                            className="gov-input w-full p-4 border border-slate-200 rounded-2xl h-32 resize-none outline-none focus:ring-2 focus:ring-gov-blue/10 transition-all font-medium text-sm"
                                            placeholder="Document the actions taken, health camp results, or village status..."
                                            required
                                        />
                                    </div>
                                )}

                                <button
                                    onClick={handleAction}
                                    className={`w-full py-4 text-white font-black uppercase tracking-widest rounded-2xl shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-3 ${myStatus === 'pending' ? 'bg-gov-blue hover:bg-gov-blue-dark shadow-gov-blue/20' : 'bg-gov-green hover:bg-gov-green-dark shadow-gov-green/20'
                                        }`}
                                >
                                    <i className={myStatus === 'pending' ? 'ri-check-double-line' : 'ri-checkbox-circle-fill'}></i>
                                    {myStatus === 'pending' ? 'Acknowledge Receipt' : 'Submit Compliance Report'}
                                </button>
                            </div>
                        )}

                        {myStatus === 'completed' && (
                            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-4">
                                <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                                    <i className="ri-checkbox-circle-fill text-xl"></i>
                                </div>
                                <div>
                                    <p className="text-emerald-800 font-bold text-sm">Action Completed</p>
                                    <p className="text-emerald-600 text-[10px] font-medium uppercase tracking-wider">Compliance record stored in hierarchy audit log</p>
                                </div>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-20 text-center flex flex-col items-center justify-center h-full min-h-[400px]">
                        <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200 mb-4 animate-bounce">
                            <i className="ri-folder-open-line text-4xl"></i>
                        </div>
                        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">Waiting for selection</p>
                        <p className="text-slate-300 text-[10px] mt-2 max-w-[200px]">Select a communication from the sidebar to review details and take action.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
