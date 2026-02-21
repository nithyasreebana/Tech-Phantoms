import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorLayout from '../../components/layout/DoctorLayout';
import { mockClinicalCases, mockMedicalAdvisories } from '../../mocks/clinical-mock-data';

export default function ClinicDashboard() {
    const navigate = useNavigate();

    // Calculate Stats
    const totalCases = mockClinicalCases.length;
    const pendingCases = mockClinicalCases.filter(c => c.status === 'pending').length;
    const criticalCases = mockClinicalCases.filter(c => c.priority === 'critical' || c.priority === 'high').length;
    const advisoriesIssued = mockMedicalAdvisories.length;

    return (
        <DoctorLayout title="Dashboard Overview">
            {/* Quick Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="gov-stat-card">
                    <div className="flex justify-between items-start mb-3">
                        <div className="gov-stat-icon bg-blue-600">
                            <i className="ri-file-list-3-line"></i>
                        </div>
                        <span className="gov-badge gov-badge-gray">Real-time</span>
                    </div>
                    <h3 className="gov-stat-value">{pendingCases}</h3>
                    <p className="gov-stat-label">Pending Reviews</p>
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-gov-blue cursor-pointer hover:underline" onClick={() => navigate('/clinic/symptom-reports')}>
                        View Queue <i className="ri-arrow-right-line ml-1"></i>
                    </div>
                </div>

                <div className="gov-stat-card relative overflow-hidden">
                    <div className="flex justify-between items-start mb-3">
                        <div className="gov-stat-icon bg-red-600">
                            <i className="ri-alarm-warning-fill"></i>
                        </div>
                        {criticalCases > 0 && <span className="flex h-2.5 w-2.5 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                        </span>}
                    </div>
                    <h3 className="gov-stat-value">{criticalCases}</h3>
                    <p className="gov-stat-label">Critical Alerts</p>
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-red-600 cursor-pointer hover:underline" onClick={() => navigate('/clinic/symptom-reports?filter=critical')}>
                        Act Now <i className="ri-arrow-right-line ml-1"></i>
                    </div>
                </div>

                <div className="gov-stat-card">
                    <div className="flex justify-between items-start mb-3">
                        <div className="gov-stat-icon bg-gov-green">
                            <i className="ri-mail-check-line"></i>
                        </div>
                    </div>
                    <h3 className="gov-stat-value">{advisoriesIssued}</h3>
                    <p className="gov-stat-label">Advisories Sent</p>
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center text-xs font-semibold text-gov-blue cursor-pointer hover:underline" onClick={() => navigate('/clinic/advisory-history')}>
                        View History <i className="ri-arrow-right-line ml-1"></i>
                    </div>
                </div>

                <div className="bg-gov-blue rounded-lg p-5 text-white shadow-sm relative overflow-hidden group">
                    <div className="absolute -right-4 -bottom-4 text-white/5 group-hover:text-white/10 transition-colors">
                        <i className="ri-hospital-line text-8xl"></i>
                    </div>
                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-white/10 rounded-md text-[10px] font-bold uppercase tracking-widest mb-3">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-300"></span>
                            Upcoming
                        </div>
                        <h3 className="text-lg font-bold mb-1">Medical Camp</h3>
                        <p className="text-blue-200 text-xs mb-3">Majuli Sector 4 • 24th Feb</p>
                        <button onClick={() => navigate('/clinic/medical-camps')} className="px-3 py-1.5 bg-white text-gov-blue text-xs font-semibold rounded-md hover:bg-blue-50 transition-colors">
                            Manage Logistics
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Activity / Critical List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-800">Priority Attention Required</h3>
                            <button onClick={() => navigate('/clinic/symptom-reports')} className="text-xs font-semibold text-gov-blue hover:text-gov-blue-light">View All →</button>
                        </div>
                        <div className="divide-y divide-gray-100">
                            {mockClinicalCases
                                .filter(c => c.priority === 'critical' || c.status === 'pending')
                                .slice(0, 4)
                                .map((c) => (
                                    <div key={c.id} className="p-4 hover:bg-gray-50 transition-colors flex items-center justify-between group cursor-pointer" onClick={() => navigate(`/clinic/symptom-reports`)}>
                                        <div className="flex items-center gap-3">
                                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center font-semibold text-xs ${c.priority === 'critical' ? 'bg-red-50 text-red-600 border border-red-200' : 'bg-amber-50 text-amber-600 border border-amber-200'}`}>
                                                {c.priority === 'critical' ? 'CR' : 'HI'}
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-gray-800 text-sm">{c.village} - {c.id}</h4>
                                                <p className="text-xs text-gray-500">{c.totalPatients} patients • ASHA: {c.ashaName}</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <span className={`gov-badge ${c.priority === 'critical' ? 'gov-badge-red' : 'gov-badge-amber'}`}>
                                                {c.priority} Risk
                                            </span>
                                            <p className="text-[10px] text-gray-400 mt-1">{new Date(c.reportedAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                ))}
                        </div>
                    </div>

                    {/* Water Quality Alerts */}
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <i className="ri-drop-fill text-blue-500"></i>
                                <h3 className="font-bold text-gray-800">Water Quality Alerts</h3>
                            </div>
                            <button onClick={() => navigate('/clinic/water-reports')} className="text-xs font-semibold text-gov-blue hover:text-gov-blue-light">Monitor →</button>
                        </div>
                        <div className="p-4">
                            <div className="flex items-center gap-3 p-4 bg-amber-50 border-l-4 border-amber-500 rounded-r-lg">
                                <div className="p-2 bg-white rounded-lg text-amber-500 shadow-sm"><i className="ri-error-warning-fill"></i></div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-semibold text-gray-800">Contamination Reported in Sector 7</h4>
                                    <p className="text-xs text-gray-600 mt-0.5">High turbidity levels reported by 3 sources. Potential link to recent gastro cases.</p>
                                </div>
                                <button onClick={() => navigate('/clinic/water-reports')} className="px-3 py-1.5 bg-white text-amber-600 text-xs font-semibold rounded-md border border-amber-200 hover:bg-amber-50 transition-colors">Review</button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Sidebar: Quick Actions & Notifications */}
                <div className="space-y-4">
                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Quick Actions</h3>
                        <div className="space-y-2">
                            <button onClick={() => navigate('/clinic/doctor-advisory')} className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-gov-blue-200 hover:bg-gov-blue-50 transition-all text-gray-600 text-left group">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-gov-blue flex items-center justify-center group-hover:bg-blue-100 transition-colors"><i className="ri-file-add-line"></i></div>
                                <span className="text-sm font-semibold">New Advisory</span>
                            </button>
                            <button onClick={() => navigate('/clinic/medical-camps')} className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-purple-200 hover:bg-purple-50 transition-all text-gray-600 text-left group">
                                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-100 transition-colors"><i className="ri-calendar-event-line"></i></div>
                                <span className="text-sm font-semibold">Plan Camp</span>
                            </button>
                            <button onClick={() => navigate('/clinic/water-reports')} className="w-full flex items-center gap-3 p-3 rounded-lg border border-gray-200 hover:border-blue-200 hover:bg-blue-50 transition-all text-gray-600 text-left group">
                                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-100 transition-colors"><i className="ri-test-tube-line"></i></div>
                                <span className="text-sm font-semibold">Log Water Test</span>
                            </button>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
                        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">District Directives</h3>
                        <div className="space-y-3">
                            <div className="flex gap-3">
                                <div className="mt-1 min-w-[3px] h-auto bg-gov-blue rounded-full"></div>
                                <div>
                                    <p className="text-xs font-semibold text-gray-800">Dengue Prevention Protocol</p>
                                    <p className="text-[10px] text-gray-500 mt-1 line-clamp-2">All PHCs to initiate Level 2 awareness campaigns. Focus on standing water removal.</p>
                                    <p className="text-[10px] text-gray-400 mt-1">2 hours ago • DHO Office</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <div className="mt-1 min-w-[3px] h-auto bg-gov-green rounded-full"></div>
                                <div>
                                    <p className="text-xs font-semibold text-gray-800">Vaccine Supply Update</p>
                                    <p className="text-[10px] text-gray-500 mt-1 line-clamp-2">New batch of Japanese Encephalitis vaccines arriving on 25th.</p>
                                    <p className="text-[10px] text-gray-400 mt-1">Yesterday • Logistics</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DoctorLayout>
    );
}
