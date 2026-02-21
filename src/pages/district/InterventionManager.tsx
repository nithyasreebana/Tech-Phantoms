import AIMS_Dispatcher from '../../components/feature/AIMS_Dispatcher';

export default function InterventionManager() {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-2xl font-extrabold text-gov-blue tracking-tight">Intervention Manager</h1>
                    <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Field Operations & Directive Dispatch</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3">
                    <AIMS_Dispatcher />
                </div>

                <div className="lg:col-span-2 space-y-4">
                    <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2 leading-none">Tracked Operations</h3>

                    {/* Active Campaign Card */}
                    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm border-l-4 border-l-gov-green">
                        <div className="flex justify-between items-start mb-4">
                            <span className="px-2 py-1 bg-gov-green/10 text-gov-green text-[10px] font-black rounded uppercase">Active Ops</span>
                            <i className="ri-more-2-fill text-slate-400"></i>
                        </div>
                        <h3 className="font-bold text-gov-blue text-sm mb-1 tracking-tight">Majuli Chlorine Drive</h3>
                        <p className="text-xs text-slate-500 mb-4 leading-relaxed">Distribution of chlorine tablets to 500 households in flood-affected zones.</p>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-[10px] mb-1 font-black text-slate-400 uppercase">
                                    <span>Field Compliance</span>
                                    <span className="text-gov-green">78%</span>
                                </div>
                                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-gov-green h-1.5 rounded-full" style={{ width: '78%' }}></div>
                                </div>
                            </div>
                            <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase">
                                <i className="ri-history-line mr-2"></i> Last update 41m ago
                            </div>
                        </div>
                    </div>

                    {/* Operational Tip */}
                    <div className="bg-gov-saffron/10 p-5 rounded-2xl border border-gov-saffron/20 group">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-gov-saffron/20 flex items-center justify-center text-gov-orange">
                                <i className="ri-lightbulb-flash-fill"></i>
                            </div>
                            <h4 className="text-xs font-black text-gov-orange-dark uppercase tracking-wider">Protocol Tip</h4>
                        </div>
                        <p className="text-xs text-gov-orange/80 leading-relaxed font-bold">Ensure "Compliance Photo" requirement is enabled for all vaccination drives to maintain the audit trail for state audits.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
