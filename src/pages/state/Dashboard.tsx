import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDistricts } from '../../mocks/admin-mock-data';
import { districtAnalyticsData, getRiskColor, getRiskLabel } from '../../data/district-geojson';
import StateMap from '../../components/maps/StateMap';
import DirectiveModal from '../../components/state/DirectiveModal';

export default function StateDashboard() {
    const navigate = useNavigate();
    const [isDirectiveOpen, setIsDirectiveOpen] = useState(false);

    // Aggregate State Metrics
    const stateMetrics = {
        totalCases: Object.values(districtAnalyticsData).reduce((s, d) => s + d.totalCases, 0),
        activeCases: Object.values(districtAnalyticsData).reduce((s, d) => s + d.activeCases, 0),
        recovered: Object.values(districtAnalyticsData).reduce((s, d) => s + d.recovered, 0),
        waterAlerts: Object.values(districtAnalyticsData).reduce((s, d) => s + d.waterContaminationAlerts, 0),
        totalDistricts: mockDistricts.length,
        totalASHA: mockDistricts.reduce((s, d) => s + d.ashaCount, 0),
        avgRiskScore: Math.round(Object.values(districtAnalyticsData).reduce((s, d) => s + d.riskScore, 0) / Object.values(districtAnalyticsData).length),
    };

    const topRiskDistricts = Object.entries(districtAnalyticsData)
        .sort(([, a], [, b]) => b.riskScore - a.riskScore)
        .slice(0, 5);

    const metricsCards = [
        { label: 'Total Cases', value: stateMetrics.totalCases.toLocaleString(), icon: 'ri-lungs-line', color: 'bg-blue-600', path: '/state/reports' },
        { label: 'Active Alerts', value: stateMetrics.waterAlerts.toString(), icon: 'ri-alarm-warning-fill', color: 'bg-amber-600', path: '/state/alerts' },
        { label: 'Avg Risk Score', value: stateMetrics.avgRiskScore.toString(), icon: 'ri-dashboard-3-line', color: 'bg-gov-blue', path: '/state/risk-intelligence' },
        { label: 'Districts Monitored', value: stateMetrics.totalDistricts.toString(), icon: 'ri-map-pin-line', color: 'bg-gov-green', path: '/state/map' },
    ];

    return (
        <div className="space-y-6 animate-fadeIn pb-8">
            {/* Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">Telangana State Overview</h2>
                    <p className="text-gray-500 text-sm">Real-time surveillance & strategic command center</p>
                </div>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setIsDirectiveOpen(true)}
                        className="gov-btn flex items-center space-x-2"
                    >
                        <i className="ri-megaphone-fill"></i>
                        <span>Issue Directive</span>
                    </button>
                    <button
                        onClick={() => navigate('/state/reports')}
                        className="gov-btn-secondary flex items-center space-x-2"
                    >
                        <i className="ri-file-chart-fill"></i>
                        <span>State Report</span>
                    </button>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {metricsCards.map((metric, i) => (
                    <div
                        key={i}
                        onClick={() => metric.path && navigate(metric.path)}
                        className="gov-stat-card cursor-pointer group relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110">
                            <i className={`${metric.icon} text-6xl text-gray-900`}></i>
                        </div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`${metric.color} gov-stat-icon`}>
                                    <i className={`${metric.icon}`}></i>
                                </div>
                                <span className="gov-stat-label mt-0">{metric.label}</span>
                            </div>
                            <h4 className="gov-stat-value">{metric.value}</h4>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Left Column: Map (2/3 width) */}
                <div className="xl:col-span-2 space-y-4">
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                <i className="ri-map-2-line text-gov-blue"></i>
                                State Risk Map
                            </h3>
                            <button onClick={() => navigate('/state/map')} className="text-xs font-semibold text-gov-blue hover:bg-gov-blue-50 px-2 py-1 rounded-md transition-colors">
                                Expand Map <i className="ri-fullscreen-line ml-1"></i>
                            </button>
                        </div>
                        <div className="p-1">
                            <StateMap />
                        </div>
                    </div>

                    {/* Quick Stats Row */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                            <p className="text-2xl font-bold text-gray-800">{stateMetrics.activeCases}</p>
                            <p className="gov-stat-label">Active Cases</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                            <p className="text-2xl font-bold text-gov-green">{stateMetrics.recovered}</p>
                            <p className="gov-stat-label">Recovered</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200 text-center">
                            <p className="text-2xl font-bold text-purple-600">{stateMetrics.totalASHA}</p>
                            <p className="gov-stat-label">Fieldforce</p>
                        </div>
                    </div>
                </div>

                {/* Right Column: High Risk Districts & Actions (1/3 width) */}
                <div className="space-y-4">
                    {/* Critical Districts List */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 bg-red-50 flex justify-between items-center">
                            <h3 className="font-bold text-red-800 flex items-center gap-2 text-sm">
                                <i className="ri-alarm-warning-fill"></i> CRITICAL ZONES
                            </h3>
                            <span className="gov-badge gov-badge-red">Top 5</span>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {topRiskDistricts.map(([name, data], i) => (
                                <div key={name} className="p-3 hover:bg-gray-50 transition-colors flex items-center gap-3">
                                    <div className="font-bold text-lg text-gray-300 w-6 text-center">{i + 1}</div>
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-gray-800 text-sm">{name}</h4>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <div className="h-1.5 flex-1 bg-gray-100 rounded-full overflow-hidden">
                                                <div className="h-full bg-red-500 rounded-full" style={{ width: `${data.riskScore}%` }}></div>
                                            </div>
                                            <span className="text-[10px] font-semibold text-gray-500">{data.riskScore}% Risk</span>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setIsDirectiveOpen(true)}
                                        className="p-2 text-gray-400 hover:text-gov-blue hover:bg-gov-blue-50 rounded-lg transition-colors"
                                        title="Send Directive"
                                    >
                                        <i className="ri-megaphone-line"></i>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recent Directives Preview */}
                    <div className="bg-gov-blue-dark rounded-lg shadow-sm border border-gray-700 p-4 text-white">
                        <div className="flex justify-between items-center mb-3">
                            <h3 className="font-semibold text-sm uppercase tracking-wide text-blue-200">Recent Directives</h3>
                            <button onClick={() => navigate('/state/directives')} className="text-xs text-blue-300 hover:text-white">View All</button>
                        </div>
                        <div className="space-y-3">
                            <div className="bg-white/5 border border-white/10 p-3 rounded-lg">
                                <div className="flex justify-between items-start">
                                    <span className="gov-badge bg-red-500/20 text-red-300 border-red-500/30 text-[10px]">High Priority</span>
                                    <span className="text-[9px] text-gray-400">2h ago</span>
                                </div>
                                <p className="text-xs font-semibold mt-1">Resource Allocation: Warangal</p>
                                <p className="text-[10px] text-gray-400 mt-1 line-clamp-1">Deploy 500 ORS packets to affected zones immediately.</p>
                            </div>
                            <div className="bg-white/5 border border-white/10 p-3 rounded-lg">
                                <div className="flex justify-between items-start">
                                    <span className="gov-badge bg-blue-500/20 text-blue-300 border-blue-500/30 text-[10px]">Normal</span>
                                    <span className="text-[9px] text-gray-400">5h ago</span>
                                </div>
                                <p className="text-xs font-semibold mt-1">Water Testing: Nalgonda</p>
                                <p className="text-[10px] text-gray-400 mt-1 line-clamp-1">Increase testing frequency in village sector 4.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <DirectiveModal isOpen={isDirectiveOpen} onClose={() => setIsDirectiveOpen(false)} />
        </div>
    );
}
