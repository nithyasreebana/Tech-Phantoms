import React from 'react';
import { DistrictAnalytics, getRiskColor, getRiskLabel } from '../../data/district-geojson';

interface DistrictAnalyticsPopupProps {
    data: DistrictAnalytics;
    onViewDetails?: (districtName: string) => void;
}

export default function DistrictAnalyticsPopup({ data, onViewDetails }: DistrictAnalyticsPopupProps) {
    const riskColor = getRiskColor(data.riskScore);
    const riskLabel = getRiskLabel(data.riskScore);

    return (
        <div className="font-sans text-slate-800" style={{ minWidth: '280px', maxWidth: '320px' }}>
            {/* Header */}
            <div
                className="flex justify-between items-center pb-3 mb-3 border-b border-slate-200"
                style={{ borderLeft: `4px solid ${riskColor}`, paddingLeft: '12px' }}
            >
                <div>
                    <h3 className="text-lg font-bold text-slate-900 m-0 leading-tight">{data.districtName}</h3>
                    <p className="text-[10px] text-slate-500 m-0 uppercase tracking-widest">District Health Stats</p>
                </div>
                <div
                    className="px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider border"
                    style={{ backgroundColor: `${riskColor}10`, color: riskColor, borderColor: riskColor }}
                >
                    {riskLabel} Risk
                </div>
            </div>

            <div className="space-y-4">
                {/* 1. Key Metrics */}
                <div className="grid grid-cols-3 gap-2">
                    <MetricItem label="Total" value={data.totalCases} color="text-slate-600" />
                    <MetricItem label="Active" value={data.activeCases} color="text-red-600" />
                    <MetricItem label="Recovered" value={data.recovered} color="text-green-600" />
                </div>

                {/* 2. Risk Score & Alerts */}
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 flex items-center justify-between">
                    <div>
                        <span className="text-[9px] text-slate-400 uppercase font-bold block mb-0.5">Risk Score</span>
                        <span className="text-2xl font-mono font-bold" style={{ color: riskColor }}>
                            {data.riskScore}
                        </span>
                    </div>
                    <div className="text-right">
                        <span className="text-[9px] text-slate-400 uppercase font-bold block mb-0.5">Water Alerts</span>
                        <div className="flex items-center justify-end text-amber-600">
                            <i className="ri-error-warning-fill mr-1 text-lg"></i>
                            <span className="text-xl font-bold">{data.waterContaminationAlerts}</span>
                        </div>
                    </div>
                </div>

                {/* 3. Trends (Simulated) */}
                <div className="pt-2">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Growth Trend</span>
                        <span className="text-[10px] text-red-500 font-bold">+12% vs last week</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-indigo-500 transition-all duration-500"
                            style={{ width: '65%' }}
                        ></div>
                    </div>
                </div>

                {/* Footer */}
                <div className="pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400">
                    <span>Last Updated: {new Date(data.lastUpdated).toLocaleDateString()}</span>
                    <button
                        onClick={() => onViewDetails?.(data.districtName)}
                        className="text-indigo-600 font-bold hover:underline"
                    >
                        View Details <i className="ri-arrow-right-line ml-0.5"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}

function MetricItem({ label, value, color }: { label: string, value: number, color: string }) {
    return (
        <div className="text-center p-2 rounded-lg bg-white border border-slate-100 shadow-sm">
            <span className="block text-[8px] text-slate-400 uppercase font-bold mb-1">{label}</span>
            <span className={`block text-sm font-bold ${color}`}>{value.toLocaleString()}</span>
        </div>
    );
}
