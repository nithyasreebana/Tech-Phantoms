import React, { useState } from 'react';
import DoctorLayout from '../../components/layout/DoctorLayout';

// Mock Data for Water Reports
const mockWaterReports = [
    { id: 'WR-001', village: 'Barshapara', source: 'Community Well #4', type: 'Well', date: '2025-02-18', issue: 'High Turbidity', status: 'critical', risk: 'High', reportedBy: 'Anjali Das (ASHA)' },
    { id: 'WR-002', village: 'Majuli Sector 2', source: 'River Pump A', type: 'River Pump', date: '2025-02-17', issue: 'Foul Smell', status: 'pending', risk: 'Moderate', reportedBy: 'Rina Devi (ASHA)' },
    { id: 'WR-003', village: 'Dihing ', source: 'Hand Pump #12', type: 'Hand Pump', date: '2025-02-16', issue: 'Clear', status: 'audited', risk: 'Safe', reportedBy: 'Sunita Bora (ASHA)' },
];

export default function WaterReports() {
    const [selectedReport, setSelectedReport] = useState<typeof mockWaterReports[0] | null>(null);
    const [assessment, setAssessment] = useState({ riskLevel: '', action: '', notes: '' });

    const handleAssess = (report: typeof mockWaterReports[0]) => {
        setSelectedReport(report);
        setAssessment({ riskLevel: report.risk, action: '', notes: '' });
    };

    const submitAssessment = () => {
        // Logic to save assessment
        alert(`Assessment submitted for ${selectedReport?.id}`);
        setSelectedReport(null);
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'critical': return 'bg-red-100 text-red-700 border-red-200';
            case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200';
            case 'audited': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <DoctorLayout title="Water Quality Monitoring">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Report List */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                            <h3 className="font-bold text-slate-800">Field Water Reports</h3>
                            <button className="text-xs font-bold text-blue-600 hover:text-blue-700">Download All CSV</button>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {mockWaterReports.map((report) => (
                                <div key={report.id} className="p-5 hover:bg-slate-50 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className={`p-3 rounded-xl ${report.type === 'Well' ? 'bg-blue-50 text-blue-600' : 'bg-cyan-50 text-cyan-600'}`}>
                                            <i className="ri-drop-fill text-xl"></i>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800 text-sm">{report.source}</h4>
                                            <p className="text-xs text-slate-500">{report.village} • Reported {new Date(report.date).toLocaleDateString()}</p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${getStatusColor(report.status)}`}>
                                                    {report.status}
                                                </span>
                                                <span className="text-[10px] text-slate-400">By {report.reportedBy}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <div className="text-right hidden md:block">
                                            <p className="text-xs font-bold text-slate-600">Issue Reported</p>
                                            <p className="text-sm font-black text-slate-800">{report.issue}</p>
                                        </div>
                                        <button
                                            onClick={() => handleAssess(report)}
                                            className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl hover:bg-slate-100 transition-colors whitespace-nowrap"
                                        >
                                            Assess Risk
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Assessment Panel (Sticky) */}
                <div className="lg:col-span-1">
                    {selectedReport ? (
                        <div className="bg-white rounded-2xl border border-slate-200 shadow-lg sticky top-24 animate-in slide-in-from-right-4 duration-300">
                            <div className="p-6 border-b border-slate-100 bg-slate-50 rounded-t-2xl">
                                <h3 className="font-bold text-slate-800">Risk Assessment</h3>
                                <p className="text-xs text-slate-500">Evaluating {selectedReport.source}</p>
                            </div>
                            <div className="p-6 space-y-4">
                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Diagnosis / Risk Level</label>
                                    <select
                                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 outline-none focus:ring-2 focus:ring-blue-500"
                                        value={assessment.riskLevel}
                                        onChange={(e) => setAssessment({ ...assessment, riskLevel: e.target.value })}
                                    >
                                        <option>Safe</option>
                                        <option>Moderate</option>
                                        <option>High</option>
                                        <option>Critical - DO NOT USE</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Recommended Action</label>
                                    <div className="space-y-2">
                                        {['Chlorination Required', 'Source Condemnation', 'Further Lab Testing Needed', 'Community Alert'].map((action) => (
                                            <label key={action} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer hover:bg-blue-50 hover:border-blue-100 transition-all">
                                                <input
                                                    type="radio"
                                                    name="action"
                                                    className="accent-blue-600"
                                                    checked={assessment.action === action}
                                                    onChange={() => setAssessment({ ...assessment, action })}
                                                />
                                                <span className="text-xs font-bold text-slate-700">{action}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Doctor's Notes</label>
                                    <textarea
                                        className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                                        rows={4}
                                        placeholder="Add instructions for ASHA worker or engineering team..."
                                        value={assessment.notes}
                                        onChange={(e) => setAssessment({ ...assessment, notes: e.target.value })}
                                    ></textarea>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button
                                        onClick={() => setSelectedReport(null)}
                                        className="flex-1 py-3 text-slate-500 font-bold text-xs hover:bg-slate-50 rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={submitAssessment}
                                        className="flex-1 py-3 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
                                    >
                                        Submit Assessment
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-8 text-center sticky top-24">
                            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 shadow-sm">
                                <i className="ri-flask-line text-2xl"></i>
                            </div>
                            <p className="text-sm font-bold text-slate-400">Select a report to assess</p>
                        </div>
                    )}
                </div>
            </div>
        </DoctorLayout>
    );
}
