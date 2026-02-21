import React from 'react';

interface Prediction {
    id: string;
    disease: string;
    riskLevel: 'High' | 'Moderate' | 'Low';
    affectedVillages: string[];
    probability: number;
    recommendedAction: string;
}

const mockPredictions: Prediction[] = [
    {
        id: 'pred-1',
        disease: 'Dengue',
        riskLevel: 'High',
        affectedVillages: ['Village Sector A', 'Village Sector B'],
        probability: 92,
        recommendedAction: 'Deploy fogging teams & increase survey frequency',
    },
    {
        id: 'pred-2',
        disease: 'Cholera',
        riskLevel: 'Moderate',
        affectedVillages: ['Village Sector F'],
        probability: 65,
        recommendedAction: 'Test water sources & distribute ORS packets',
    },
    {
        id: 'pred-3',
        disease: 'Malaria',
        riskLevel: 'Low',
        affectedVillages: ['Village Sector J'],
        probability: 30,
        recommendedAction: 'Monitor fever cases',
    },
];

export default function OutbreakPredictions() {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                <h3 className="font-bold text-slate-800 flex items-center gap-2">
                    <i className="ri-brain-line text-purple-600"></i>
                    AI Outbreak Forecast
                </h3>
                <span className="text-[10px] font-bold text-purple-600 bg-purple-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Beta Model v1.2
                </span>
            </div>

            <div className="divide-y divide-slate-100">
                {mockPredictions.map((pred) => (
                    <div key={pred.id} className="p-4 hover:bg-slate-50 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                            <div>
                                <h4 className="font-bold text-slate-900">{pred.disease}</h4>
                                <p className="text-xs text-slate-500">
                                    Likelihood: <span className={`font-bold ${pred.probability > 80 ? 'text-red-600' :
                                            pred.probability > 50 ? 'text-orange-600' : 'text-slate-600'
                                        }`}>{pred.probability}%</span>
                                </p>
                            </div>
                            <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wide ${pred.riskLevel === 'High' ? 'bg-red-100 text-red-700' :
                                    pred.riskLevel === 'Moderate' ? 'bg-orange-100 text-orange-700' :
                                        'bg-green-100 text-green-700'
                                }`}>
                                {pred.riskLevel} Risk
                            </span>
                        </div>

                        <div className="mb-3">
                            <p className="text-xs text-slate-500 mb-1">Affected Zones:</p>
                            <div className="flex flex-wrap gap-1">
                                {pred.affectedVillages.map(v => (
                                    <span key={v} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[10px] rounded border border-slate-200">
                                        {v}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded p-2 flex items-start gap-2">
                            <i className="ri-lightbulb-flash-line text-blue-600 mt-0.5"></i>
                            <div>
                                <p className="text-[10px] font-bold text-blue-800 uppercase mb-0.5">Recommended Action</p>
                                <p className="text-xs text-blue-700 leading-tight">{pred.recommendedAction}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors">
                View Full Analysis Report
            </button>
        </div>
    );
}
