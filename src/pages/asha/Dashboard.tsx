import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AshaLayout from '../../components/layout/AshaLayout';

export default function AshaDashboard() {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <AshaLayout title="Dashboard Overview">
            <div className="space-y-6 animate-fadeIn">

                {/* 1. Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {/* Total Surveys */}
                    <div className="gov-stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <div className="gov-stat-icon bg-blue-600">
                                <i className="ri-file-list-3-line text-lg"></i>
                            </div>
                            <span className="gov-badge gov-badge-green">+12 this week</span>
                        </div>
                        <p className="gov-stat-label">New Cases Logged</p>
                        <h3 className="gov-stat-value">42</h3>
                    </div>

                    {/* Patients Monitored */}
                    <div className="gov-stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <div className="gov-stat-icon bg-purple-600">
                                <i className="ri-user-heart-line text-lg"></i>
                            </div>
                            <span className="gov-badge gov-badge-blue">Active</span>
                        </div>
                        <p className="gov-stat-label">Patients Monitored</p>
                        <h3 className="gov-stat-value">18</h3>
                    </div>

                    {/* Water Reports */}
                    <div className="gov-stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <div className="gov-stat-icon bg-gov-green">
                                <i className="ri-drop-line text-lg"></i>
                            </div>
                            <span className="gov-badge gov-badge-green">Verified</span>
                        </div>
                        <p className="gov-stat-label">Water Reports</p>
                        <h3 className="gov-stat-value">7</h3>
                    </div>

                    {/* Health Alerts */}
                    <div className="gov-stat-card">
                        <div className="flex items-center justify-between mb-3">
                            <div className="gov-stat-icon bg-red-600">
                                <i className="ri-alarm-warning-line text-lg"></i>
                            </div>
                            <span className="gov-badge gov-badge-red animate-pulse">Action Req.</span>
                        </div>
                        <p className="gov-stat-label">Active Alerts</p>
                        <h3 className="gov-stat-value">3</h3>
                    </div>
                </div>

                {/* 2. Quick Actions */}
                <div className="gov-action-panel relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-2xl"></div>

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h2 className="text-xl font-bold mb-1">Quick Actions</h2>
                            <p className="text-white/70 text-sm max-w-md">Access your most frequent tasks efficiently. Log new data or verify existing reports.</p>
                        </div>
                        <div className="flex flex-wrap gap-3 w-full md:w-auto">
                            <button
                                onClick={() => navigate('/asha/new-case')}
                                className="flex-1 md:flex-none py-3 px-5 bg-white text-gov-blue rounded-lg font-semibold text-sm hover:bg-blue-50 transition-all flex items-center justify-center gap-2 shadow-sm"
                            >
                                <i className="ri-add-circle-line text-lg"></i>
                                <span>Log Symptoms</span>
                            </button>
                            <button
                                onClick={() => navigate('/asha/water-monitoring')}
                                className="flex-1 md:flex-none py-3 px-5 bg-white/10 border border-white/20 text-white rounded-lg font-semibold text-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="ri-drop-line text-lg"></i>
                                <span>Log Water Issue</span>
                            </button>
                            <button
                                onClick={() => navigate('/asha/doctor-advisories')}
                                className="flex-1 md:flex-none py-3 px-5 bg-white/10 border border-white/20 text-white rounded-lg font-semibold text-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="ri-stethoscope-line text-lg"></i>
                                <span>Advisories</span>
                            </button>
                            <button
                                onClick={() => navigate('/asha/health-camps')}
                                className="flex-1 md:flex-none py-3 px-5 bg-white/10 border border-white/20 text-white rounded-lg font-semibold text-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="ri-first-aid-kit-line text-lg"></i>
                                <span>Health Camps</span>
                            </button>
                            <button
                                onClick={() => navigate('/asha/broadcast')}
                                className="flex-1 md:flex-none py-3 px-5 bg-white/10 border border-white/20 text-white rounded-lg font-semibold text-sm hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="ri-broadcast-line text-lg"></i>
                                <span>Broadcast</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* 3. Emergency Alerts Section */}
                <div id="alerts" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Active Alerts List */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                                <i className="ri-broadcast-line text-red-500"></i>
                                Emergency Alerts
                            </h3>
                            <span className="gov-badge gov-badge-red uppercase tracking-wider">Live</span>
                        </div>

                        <div className="space-y-3">
                            {[1].map((alert) => (
                                <div key={alert} className="p-4 bg-red-50 border-l-4 border-red-500 rounded-r-lg">
                                    <div className="flex justify-between items-start mb-2">
                                        <h4 className="font-semibold text-gray-900 text-sm">Contamination Warning</h4>
                                        <span className="text-[10px] text-gray-500 font-medium">10 mins ago</span>
                                    </div>
                                    <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                        High coliform levels detected in **Ganga Well #2**. Advise residents to boil water before consumption.
                                    </p>
                                    <button onClick={() => navigate('/asha/broadcast')} className="text-xs font-semibold text-red-600 hover:text-red-800 flex items-center gap-1">
                                        <i className="ri-share-forward-line"></i> Broadcast Advisory
                                    </button>
                                </div>
                            ))}
                            <div className="p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className="font-semibold text-gray-900 text-sm">Dengue Outbreak Risk</h4>
                                    <span className="text-[10px] text-gray-500 font-medium">2 hours ago</span>
                                </div>
                                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                    Mosquito breeding sites identified in Ward 4. Initiate cleaning drive.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Emergency Contacts & Help */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                        <h3 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
                            <i className="ri-phone-warning-line text-blue-500"></i>
                            Quick Emergency Support
                        </h3>

                        <div className="grid grid-cols-2 gap-3">
                            <a href="tel:108" className="p-4 rounded-lg border border-gray-200 hover:border-red-300 hover:bg-red-50 transition-all text-left group block">
                                <div className="w-9 h-9 bg-red-100 rounded-lg flex items-center justify-center text-red-600 mb-2 group-hover:scale-105 transition-transform">
                                    <i className="ri-ambulance-line text-lg"></i>
                                </div>
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Ambulance</p>
                                <p className="text-lg font-bold text-gray-900">108</p>
                            </a>

                            <a href="tel:03778223344" className="p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-left group block">
                                <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600 mb-2 group-hover:scale-105 transition-transform">
                                    <i className="ri-hospital-line text-lg"></i>
                                </div>
                                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Dist. Hospital</p>
                                <p className="text-lg font-bold text-gray-900">03778-223344</p>
                            </a>
                        </div>

                        <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                            <h4 className="text-sm font-semibold text-gray-900 mb-2">PHC Medical Officer</h4>
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 bg-gray-200 rounded-lg flex items-center justify-center text-gray-600 font-semibold text-xs">Dr</div>
                                <div>
                                    <p className="text-sm font-semibold text-gray-800">Dr. S. Bhattacharya</p>
                                    <p className="text-xs text-gray-500">+91 98765 43210</p>
                                </div>
                                <a href="tel:919876543210" className="ml-auto w-8 h-8 bg-gov-green text-white rounded-lg flex items-center justify-center shadow-sm hover:bg-gov-green-dark transition-colors">
                                    <i className="ri-phone-fill"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </AshaLayout>
    );
}
