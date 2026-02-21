import React from 'react';
import { VillageHealthData, getRiskBgColor, getRiskBorderColor } from '../../data/village-health-data';

interface VillageHealthPopupProps {
    data: VillageHealthData;
}

export default function VillageHealthPopup({ data }: VillageHealthPopupProps) {
    const borderColor = getRiskBorderColor(data.riskLevel);
    const bgColor = getRiskBgColor(data.riskLevel);

    return (
        <div className="font-sans text-slate-800" style={{ minWidth: '320px', maxWidth: '360px' }}>
            {/* Header */}
            <div
                className="flex justify-between items-center pb-3 mb-3 border-b border-slate-200"
                style={{ borderLeft: `4px solid ${borderColor}`, paddingLeft: '12px' }}
            >
                <div>
                    <h3 className="text-lg font-bold text-slate-900 m-0 leading-tight">{data.name}</h3>
                    <p className="text-xs text-slate-500 m-0">{data.district} District</p>
                </div>
                <div
                    className="px-2 py-1 rounded text-xs font-bold uppercase tracking-wider"
                    style={{ backgroundColor: bgColor, color: borderColor, border: `1px solid ${borderColor}` }}
                >
                    {data.riskLevel} Risk
                </div>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-1 custom-scrollbar">

                {/* 1. Basic Info */}
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-2 rounded-lg">
                    <div className="flex flex-col">
                        <span className="opacity-70 text-[10px] uppercase">Population</span>
                        <span className="font-semibold text-slate-800 text-sm">{data.population.toLocaleString()}</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="opacity-70 text-[10px] uppercase">Households</span>
                        <span className="font-semibold text-slate-800 text-sm">{data.households}</span>
                    </div>
                    <div className="col-span-2 flex flex-col mt-1 pt-1 border-t border-slate-200">
                        <span className="opacity-70 text-[10px] uppercase">Water Sources</span>
                        <span className="font-semibold text-slate-800">{data.waterSources.join(', ')}</span>
                    </div>
                </div>

                {/* 2. Health Risk & Symptoms */}
                <div>
                    <h4 className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                        <span className="mr-2">❤️</span> Reported Symptoms (7 Days)
                    </h4>
                    <div className="grid grid-cols-5 gap-1 text-center">
                        <SymptomItem label="Fever" count={data.symptoms.fever} color="text-red-500" icon="ri-thermometer-line" />
                        <SymptomItem label="Diarrhea" count={data.symptoms.diarrhea} color="text-orange-500" icon="ri-virus-line" />
                        <SymptomItem label="Vomit" count={data.symptoms.vomiting} color="text-yellow-600" icon="ri-empathize-line" />
                        <SymptomItem label="Skin" count={data.symptoms.skinIssues} color="text-purple-500" icon="ri-hand-sanitizer-line" />
                        <SymptomItem label="Resp." count={data.symptoms.respiratory} color="text-blue-500" icon="ri-lungs-line" />
                    </div>
                </div>

                {/* 3. Water Quality Alerts */}
                {data.waterQuality.unsafeSources > 0 ? (
                    <div className="bg-red-50 border border-red-100 rounded-lg p-3">
                        <h4 className="flex items-center text-red-700 font-bold text-xs mb-1">
                            <i className="ri-drop-line mr-1.5 text-lg"></i> Water Quality Alert
                        </h4>
                        <div className="text-xs text-red-600 space-y-1 ml-1">
                            <p className="font-semibold">{data.waterQuality.unsafeSources} Unsafe Source(s) Detected</p>
                            <p>Contamination: <span className="font-bold">{data.waterQuality.contaminationType}</span></p>
                            <p className="italic opacity-90 text-[10px] mt-1">Action: {data.waterQuality.action}</p>
                        </div>
                    </div>
                ) : (
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-center">
                        <i className="ri-drop-fill mr-2 text-blue-500 text-lg"></i>
                        <span className="text-xs font-medium text-blue-700">Water sources reported safe.</span>
                    </div>
                )}

                {/* 4. Early Warning Alert */}
                {data.earlyWarning && (
                    <div className={`p-3 rounded-lg border flex items-start ${data.earlyWarning.severity === 'Critical' ? 'bg-red-100 border-red-200 text-red-800' :
                            data.earlyWarning.severity === 'High' ? 'bg-orange-50 border-orange-200 text-orange-800' :
                                'bg-yellow-50 border-yellow-200 text-yellow-800'
                        }`}>
                        <i className="ri-alarm-warning-fill text-xl mr-2 mt-0.5"></i>
                        <div>
                            <h4 className="font-bold text-xs uppercase tracking-wide opacity-80 mb-0.5">Early Warning System</h4>
                            <p className="font-bold text-sm leading-tight">{data.earlyWarning.alert}</p>
                            <span className="inline-block mt-1 px-1.5 py-0.5 bg-white/50 rounded text-[10px] font-bold">
                                Severity: {data.earlyWarning.severity}
                            </span>
                        </div>
                    </div>
                )}

                {/* 5. ASHA Worker Status */}
                <div className="flex items-center gap-3 p-2 border border-slate-100 rounded-lg bg-white shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-violet-100 text-violet-600 flex items-center justify-center">
                        <i className="ri-nurse-line"></i>
                    </div>
                    <div className="flex-1">
                        <p className="text-xs font-bold text-slate-800">{data.ashaWorker.name}</p>
                        <p className="text-[10px] text-slate-500">Last Visit: <span className="font-medium text-slate-700">{data.ashaWorker.lastVisit}</span></p>
                    </div>
                    <div className="text-right">
                        <span className="block text-lg font-bold text-violet-600 leading-none">{data.ashaWorker.casesReported}</span>
                        <span className="text-[9px] text-slate-400 uppercase font-medium">Cases</span>
                    </div>
                </div>

                {/* 6. Recommended Actions */}
                <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 px-1">Recommended Actions</h4>
                    <ul className="space-y-1.5">
                        {data.recommendedActions.map((action, idx) => (
                            <li key={idx} className="flex items-start text-xs text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded border-l-2 border-slate-300">
                                <i className="ri-check-line text-green-500 mr-2 mt-0.5"></i>
                                {action}
                            </li>
                        ))}
                    </ul>
                </div>

            </div>

            {/* Footer */}
            <div className="mt-4 pt-3 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-400">
                <span>Updated: {new Date(data.lastUpdated).toLocaleDateString()}</span>
                <button className="text-indigo-600 font-bold hover:underline flex items-center">
                    View Full Report <i className="ri-arrow-right-line ml-1"></i>
                </button>
            </div>
        </div>
    );
}

function SymptomItem({ label, count, color, icon }: { label: string, count: number, color: string, icon: string }) {
    return (
        <div className="flex flex-col items-center p-1.5 bg-slate-50 rounded border border-slate-100">
            <i className={`${icon} ${color} text-sm mb-1`}></i>
            <span className={`font-bold text-sm ${count > 0 ? 'text-slate-800' : 'text-slate-400'}`}>{count}</span>
            <span className="text-[9px] text-slate-500 uppercase">{label}</span>
        </div>
    );
}
