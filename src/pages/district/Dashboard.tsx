import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockDistricts, mockPHCs, mockAuditLogs } from '../../mocks/admin-mock-data';
import DistrictRiskMap from '../../components/maps/DistrictRiskMap';
import OutbreakPredictions from '../../components/district/OutbreakPredictions';
import InterventionModal from '../../components/district/InterventionModal';
import { districtAnalyticsData, getRiskColor, getRiskLabel } from '../../data/district-geojson';

export default function DistrictDashboard() {
    const navigate = useNavigate();
    const [isInterventionOpen, setIsInterventionOpen] = useState(false);

    // Simulate logged-in district admin's assigned district
    const myDistrict = mockDistricts.find(d => d.name === 'Nalgonda') || mockDistricts[0];
    const loggedInDistrict = myDistrict.name;
    const myPHCs = mockPHCs.filter(phc => phc.districtId === myDistrict.id);
    const recentActivity = mockAuditLogs.slice(0, 5);
    const analytics = districtAnalyticsData[loggedInDistrict];

    const districtMetrics = [
        { label: 'Total Symptom Reports', value: analytics?.totalCases.toString() || '0', icon: 'ri-file-list-3-line', color: 'bg-blue-600', path: '/district/asha-reports' },
        { label: 'Water Quality Alerts', value: analytics?.waterContaminationAlerts.toString() || '0', icon: 'ri-drop-line', color: 'bg-cyan-600', path: '/district/water-reports' },
        { label: 'High Risk Villages', value: '3', icon: 'ri-alert-fill', color: 'bg-red-600', path: '/district/risk-map' },
        { label: 'Active Interventions', value: '5', icon: 'ri-first-aid-kit-fill', color: 'bg-gov-green', path: '/district/interventions' },
    ];

    return (
        <div className="space-y-6 animate-fadeIn pb-8">
            {/* District Header & Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center space-x-3 mb-1">
                        <h2 className="text-xl font-bold text-gray-900 tracking-tight">{myDistrict.name} Command Center</h2>
                        <span className="gov-badge gov-badge-blue uppercase text-[10px] tracking-wider">
                            District Admin
                        </span>
                    </div>
                    <p className="text-gray-500 text-sm">
                        Live Surveillance & Integrated Response System
                    </p>
                </div>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setIsInterventionOpen(true)}
                        className="gov-btn-danger flex items-center space-x-2"
                    >
                        <i className="ri-alarm-warning-fill"></i>
                        <span>Trigger Intervention</span>
                    </button>
                    <button
                        onClick={() => navigate('/district/reports')}
                        className="gov-btn-secondary flex items-center space-x-2"
                    >
                        <i className="ri-download-cloud-2-line"></i>
                        <span>Export Data</span>
                    </button>
                </div>
            </div>

            {/* Metrics Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {districtMetrics.map((metric, i) => (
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

            {/* Main Interactive Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Left Column: Map & Analytics (2/3 width) */}
                <div className="xl:col-span-2 space-y-4">
                    {/* Live Map */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                <i className="ri-radar-line text-gov-blue"></i>
                                Live Threat Map
                            </h3>
                            <span className="text-[10px] font-mono text-gray-400">
                                UPDATED: {new Date().toLocaleTimeString()}
                            </span>
                        </div>
                        <div className="p-1">
                            <DistrictRiskMap
                                loggedInDistrict={loggedInDistrict}
                                userRole="district_collector"
                                onDistrictClick={(d) => navigate(`/district/risk-map?district=${d}`)}
                            />
                        </div>
                    </div>

                    {/* Quick Stats Row */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">PHC Operational Status</h4>
                            <div className="flex items-end gap-2">
                                <span className="text-2xl font-bold text-gov-green">{myPHCs.filter(p => p.status === 'active').length}</span>
                                <span className="text-xs font-semibold text-gray-400 mb-1">/ {myPHCs.length} Active</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2">
                                <div className="bg-gov-green h-1.5 rounded-full" style={{ width: `${(myPHCs.filter(p => p.status === 'active').length / myPHCs.length) * 100}%` }}></div>
                            </div>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-200">
                            <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">ASHA Reporting Rate</h4>
                            <div className="flex items-end gap-2">
                                <span className="text-2xl font-bold text-purple-600">92%</span>
                                <span className="text-xs font-semibold text-gray-400 mb-1">Compliance</span>
                            </div>
                            <div className="w-full bg-gray-100 h-1.5 rounded-full mt-2">
                                <div className="bg-purple-500 h-1.5 rounded-full" style={{ width: '92%' }}></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Predictions & Activity (1/3 width) */}
                <div className="space-y-4">
                    {/* AI Predictions */}
                    <OutbreakPredictions />

                    {/* Recent Activity Feed */}
                    <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                        <div className="p-4 border-b border-gray-100">
                            <h3 className="font-bold text-gray-800">Recent Alerts</h3>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="p-3 flex gap-3 hover:bg-gray-50 transition-colors">
                                    <div className={`mt-1 p-1.5 rounded-lg shrink-0 ${activity.riskLevel === 'high' ? 'bg-red-50 text-red-600' :
                                        activity.riskLevel === 'medium' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                                        }`}>
                                        <i className={`ri-${activity.riskLevel === 'high' ? 'alarm-warning-fill' :
                                            activity.riskLevel === 'medium' ? 'alert-fill' : 'information-fill'
                                            } text-xs`}></i>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold text-gray-800">{activity.details}</p>
                                        <p className="text-[10px] text-gray-400 mt-0.5">
                                            {new Date(activity.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • Via System
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-2 border-t border-gray-100">
                            <button onClick={() => navigate('/district/alerts')} className="w-full py-2 text-xs font-semibold text-gov-blue hover:bg-gov-blue-50 rounded-md transition-colors">
                                View All Alerts
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <InterventionModal isOpen={isInterventionOpen} onClose={() => setIsInterventionOpen(false)} />
        </div>
    );
}
