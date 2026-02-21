import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import CommunityLayout from '../../components/layout/CommunityLayout';

export default function CommunityDashboard() {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Mock Data
    const submissions = [
        { id: 'RPT-001', date: '2026-02-11', type: 'Symptom', status: 'Submitted', details: 'Fever, Diarrhea', severity: 'Moderate' },
        { id: 'RPT-002', date: '2026-02-11', type: 'Water', status: 'Under Review', details: 'High Turbidity', severity: null },
    ];
    const alertsCount = 1;
    const waterSafetyStatus: string = 'Action Needed';

    return (
        <CommunityLayout>
            <div className="space-y-6 animate-fadeIn">
                {/* Welcome Section */}
                <div>
                    <h1 className="text-xl font-bold text-gray-900">Dashboard Overview</h1>
                    <p className="text-gray-500 text-sm mt-0.5">Welcome back, {user?.profile?.fullName?.split(' ')[0] || 'Community Member'}</p>
                </div>

                {/* Overview Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Total Reports */}
                    <div className="gov-stat-card">
                        <div className="flex justify-between items-start mb-3">
                            <div className="gov-stat-icon bg-blue-600">
                                <i className="ri-file-list-3-line"></i>
                            </div>
                            <span className="gov-badge gov-badge-blue">+2 this week</span>
                        </div>
                        <p className="gov-stat-label">Total Reports</p>
                        <h3 className="gov-stat-value mt-1">{submissions.length}</h3>
                        <div className="mt-3 pt-3 border-t border-gray-100">
                            <button onClick={() => navigate('/community/submissions')} className="text-xs font-semibold text-gov-blue hover:text-gov-blue-light">View All →</button>
                        </div>
                    </div>

                    {/* Health Alerts */}
                    <div className="gov-stat-card">
                        <div className="flex justify-between items-start mb-3">
                            <div className="gov-stat-icon bg-red-600">
                                <i className="ri-alarm-warning-line"></i>
                            </div>
                            {alertsCount > 0 && <span className="flex h-2.5 w-2.5 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                            </span>}
                        </div>
                        <p className="gov-stat-label">Nearby Health Alerts</p>
                        <h3 className="gov-stat-value mt-1">{alertsCount} Active</h3>
                        <div className="mt-3 pt-3 border-t border-gray-100">
                            <button onClick={() => navigate('/community/alerts')} className="text-xs font-semibold text-red-600 hover:text-red-700">Check Alerts →</button>
                        </div>
                    </div>

                    {/* Water Safety */}
                    <div className="gov-stat-card">
                        <div className="flex justify-between items-start mb-3">
                            <div className={`gov-stat-icon ${waterSafetyStatus === 'Safe' ? 'bg-green-600' : 'bg-amber-500'}`}>
                                <i className="ri-drop-line"></i>
                            </div>
                        </div>
                        <p className="gov-stat-label">Water Safety Status</p>
                        <h3 className={`text-lg font-bold mt-1 ${waterSafetyStatus === 'Safe' ? 'text-green-700' : 'text-amber-600'}`}>{waterSafetyStatus}</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Last checked: 2 days ago</p>
                        <div className="mt-3 pt-3 border-t border-gray-100">
                            <button onClick={() => navigate('/water-report')} className="text-xs font-semibold text-gov-blue hover:text-gov-blue-light">Report Issue →</button>
                        </div>
                    </div>

                    {/* Emergency Contacts */}
                    <div className="gov-stat-card">
                        <div className="flex justify-between items-start mb-3">
                            <div className="gov-stat-icon bg-gov-blue">
                                <i className="ri-hospital-line"></i>
                            </div>
                        </div>
                        <p className="gov-stat-label">Emergency Contacts</p>
                        <h3 className="text-lg font-bold text-gray-900 mt-1">Help Available</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Ambulance, Police, Hospitals</p>
                        <div className="mt-3 pt-3 border-t border-gray-100">
                            <button onClick={() => navigate('/community/emergency-help')} className="text-xs font-semibold text-gov-blue hover:text-gov-blue-light">View Contacts →</button>
                        </div>
                    </div>
                </div>

                {/* Quick Actions & Recent Submissions */}
                <div className="grid lg:grid-cols-3 gap-6">
                    {/* Recent Submissions */}
                    <div className="lg:col-span-2 space-y-3">
                        <div className="flex justify-between items-center">
                            <h2 className="gov-section-title border-0 pb-0 mb-0">Recent Submissions</h2>
                            <button onClick={() => navigate('/community/submissions')} className="text-sm font-semibold text-gov-blue hover:text-gov-blue-light">View All →</button>
                        </div>

                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                            {submissions.length > 0 ? (
                                <div className="divide-y divide-gray-100">
                                    {submissions.map(sub => (
                                        <div key={sub.id} className="p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-base ${sub.type === 'Symptom' ? 'bg-blue-50 text-blue-600' : 'bg-green-50 text-green-600'}`}>
                                                    <i className={sub.type === 'Symptom' ? 'ri-capsule-line' : 'ri-drop-line'}></i>
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-gray-800 text-sm">{sub.type} Report</p>
                                                    <p className="text-xs text-gray-500">{sub.details}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <span className={`gov-badge ${sub.status === 'Verified' ? 'gov-badge-green' : 'gov-badge-amber'}`}>
                                                    {sub.status}
                                                </span>
                                                <p className="text-[10px] text-gray-400 mt-1">{sub.date}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-8 text-center text-gray-400">
                                    <p>No recent submissions</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Quick Report Actions */}
                    <div className="space-y-3">
                        <h2 className="gov-section-title border-0 pb-0 mb-0">Quick Report</h2>
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4 space-y-3">
                            <button
                                onClick={() => navigate('/report-symptoms')}
                                className="w-full p-4 rounded-lg bg-gov-blue text-white hover:bg-gov-blue-light transition-all flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center text-lg">
                                        <i className="ri-capsule-line"></i>
                                    </div>
                                    <div className="text-left">
                                        <p className="font-semibold text-sm">Report Symptoms</p>
                                        <p className="text-[10px] text-white/70">Feeling unwell?</p>
                                    </div>
                                </div>
                                <i className="ri-arrow-right-line opacity-60 group-hover:opacity-100 transition-opacity"></i>
                            </button>

                            <button
                                onClick={() => navigate('/water-report')}
                                className="w-full p-4 rounded-lg bg-gov-green text-white hover:bg-gov-green-dark transition-all flex items-center justify-between group"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-9 h-9 bg-white/15 rounded-lg flex items-center justify-center text-lg">
                                        <i className="ri-drop-line"></i>
                                    </div>
                                    <div className="text-left">
                                        <p className="font-semibold text-sm">Water Issue</p>
                                        <p className="text-[10px] text-white/70">Quality check</p>
                                    </div>
                                </div>
                                <i className="ri-arrow-right-line opacity-60 group-hover:opacity-100 transition-opacity"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </CommunityLayout>
    );
}
