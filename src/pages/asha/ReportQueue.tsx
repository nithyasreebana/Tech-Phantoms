import { useState } from 'react';
import AshaLayout from '../../components/layout/AshaLayout';

export default function MySubmissions() {
    const [filter, setFilter] = useState('All');

    // Mock Data
    const reports = [
        { id: 'R-2402-124', type: 'Symptom', subject: 'Ramesh Gupta', location: 'Ward 4, House 12', date: '2024-02-19', status: 'Submitted', risk: 'High' },
        { id: 'R-2402-123', type: 'Water', subject: 'South Hand Pump', location: 'Near School', date: '2024-02-18', status: 'Verified', risk: 'Medium' },
        { id: 'R-2402-122', type: 'Symptom', subject: 'Sita Devi', location: 'Market Cluster', date: '2024-02-18', status: 'Action Taken', risk: 'Low' },
        { id: 'R-2402-121', type: 'Water', subject: 'River Bank', location: 'East Ghat', date: '2024-02-17', status: 'Verified', risk: 'Safe' },
        { id: 'R-2402-120', type: 'Symptom', subject: 'Minor Child', location: 'Ward 2', date: '2024-02-16', status: 'Submitted', risk: 'Severe' },
    ];

    const getRiskColor = (risk: string) => {
        switch (risk) {
            case 'High': case 'Severe': return 'text-red-600 bg-red-50 border-red-100';
            case 'Medium': return 'text-orange-600 bg-orange-50 border-orange-100';
            case 'Low': case 'Safe': return 'text-green-600 bg-green-50 border-green-100';
            default: return 'text-gray-600 bg-gray-50 border-gray-100';
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Submitted': return 'text-blue-600 bg-blue-50';
            case 'Verified': return 'text-purple-600 bg-purple-50';
            case 'Action Taken': return 'text-green-600 bg-green-50';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    const downloadReport = (id: string) => {
        alert(`Downloading report details for ${id}...`);
    };

    return (
        <AshaLayout title="My Submissions">
            <div className="space-y-6 animate-fadeIn">

                {/* 1. Header & Filters */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-lg font-bold text-navy">Submitted Reports</h2>
                        <p className="text-xs text-gray-500">Track status and active issues.</p>
                    </div>

                    <div className="flex items-center space-x-2 no-scrollbar overflow-x-auto">
                        {['All', 'Symptom', 'Water', 'High Risk'].map(f => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${filter === f ? 'bg-navy text-white border-navy shadow-md' : 'bg-white text-gray-500 border-gray-200 hover:border-navy hover:text-navy hover:bg-gray-50'}`}
                            >
                                {f}
                            </button>
                        ))}
                    </div>
                </div>

                {/* 2. Reports List (Responsive Table/Card) */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                    {/* Desktop Table */}
                    <div className="hidden md:block overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="p-4 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider pl-6">ID & Type</th>
                                    <th className="p-4 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Subject / Location</th>
                                    <th className="p-4 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Date</th>
                                    <th className="p-4 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Risk Level</th>
                                    <th className="p-4 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider">Status</th>
                                    <th className="p-4 py-5 text-xs font-bold text-gray-400 uppercase tracking-wider text-right pr-6">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {reports.map((report) => (
                                    <tr key={report.id} className="hover:bg-blue-50/30 transition-colors group">
                                        <td className="p-4 pl-6">
                                            <span className="font-bold text-navy text-sm block">{report.id}</span>
                                            <div className="flex items-center gap-1.5 mt-1">
                                                <i className={`text-xs ${report.type === 'Symptom' ? 'ri-user-heart-line text-blue-500' : 'ri-drop-line text-teal-500'}`}></i>
                                                <span className="text-xs text-gray-500 font-medium">{report.type}</span>
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <p className="font-bold text-gray-800 text-sm">{report.subject}</p>
                                            <p className="text-xs text-gray-400">{report.location}</p>
                                        </td>
                                        <td className="p-4 text-sm font-medium text-gray-500">{report.date}</td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wide border ${getRiskColor(report.risk)}`}>
                                                {report.risk}
                                            </span>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold flex items-center w-fit gap-1.5 ${getStatusColor(report.status)}`}>
                                                <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="p-4 text-right pr-6">
                                            <div className="flex items-center justify-end gap-2">
                                                <button
                                                    onClick={() => downloadReport(report.id)}
                                                    className="p-2 text-gray-400 hover:text-navy hover:bg-gray-100 rounded-lg transition-all"
                                                    title="View Details"
                                                >
                                                    <i className="ri-eye-line text-lg"></i>
                                                </button>
                                                <button
                                                    onClick={() => downloadReport(report.id)}
                                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                    title="Download PDF"
                                                >
                                                    <i className="ri-download-2-line text-lg"></i>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile Card View */}
                    <div className="md:hidden p-4 space-y-4">
                        {reports.map((report) => (
                            <div key={report.id} className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm relative overflow-hidden">
                                <div className={`absolute left-0 top-0 bottom-0 w-1 ${report.risk === 'High' || report.risk === 'Severe' ? 'bg-red-500' : report.risk === 'Medium' ? 'bg-orange-400' : 'bg-green-500'}`}></div>

                                <div className="flex justify-between items-start mb-3 pl-3">
                                    <div>
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{report.id}</span>
                                        <h3 className="text-navy font-bold text-base">{report.subject}</h3>
                                        <p className="text-xs text-gray-500">{report.location}</p>
                                    </div>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${report.type === 'Symptom' ? 'bg-blue-50 text-blue-600' : 'bg-teal-50 text-teal-600'}`}>
                                        <i className={report.type === 'Symptom' ? 'ri-user-heart-line' : 'ri-drop-line'}></i>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pl-3 border-t border-gray-50 pt-3">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${getStatusColor(report.status)}`}>
                                        {report.status}
                                    </span>
                                    <div className="flex gap-2">
                                        <button onClick={() => downloadReport(report.id)} className="px-3 py-1.5 bg-gray-50 text-navy text-xs font-bold rounded-lg border border-gray-100">
                                            View
                                        </button>
                                        <button onClick={() => downloadReport(report.id)} className="px-3 py-1.5 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg border border-blue-100">
                                            Download
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Empty State Mockup */}
                    {reports.length === 0 && (
                        <div className="p-12 text-center">
                            <i className="ri-file-list-3-line text-4xl text-gray-300 mb-2"></i>
                            <p className="text-gray-400 font-medium">No reports found.</p>
                        </div>
                    )}
                </div>

            </div>
        </AshaLayout>
    );
}
