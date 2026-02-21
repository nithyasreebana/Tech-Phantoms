import React, { useState } from 'react';
import { useToast } from '../../utils/useToast';
import ToastContainer from '../../components/feature/ToastContainer';

const REPORTS = [
    {
        id: 'sitrep',
        title: 'Daily Situation Report',
        icon: 'ri-file-text-fill',
        iconBg: 'bg-red-50 text-red-500',
        desc: 'Generated automatically at 08:00 AM. Includes cases, alerts, and ASHA activity.',
        schedule: 'Daily • 08:00 AM',
        lastGenerated: 'Today, 08:00 AM',
        format: ['PDF', 'DOCX'],
    },
    {
        id: 'weekly',
        title: 'Weekly Epidemiological Summary',
        icon: 'ri-bar-chart-2-fill',
        iconBg: 'bg-blue-50 text-blue-500',
        desc: 'Trend analysis, block-wise disease counts, and outbreak risk scores for the week.',
        schedule: 'Every Monday',
        lastGenerated: 'Mon, Feb 17',
        format: ['PDF', 'XLSX'],
    },
    {
        id: 'water',
        title: 'Water Quality Report',
        icon: 'ri-drop-fill',
        iconBg: 'bg-cyan-50 text-cyan-500',
        desc: 'All water contamination observations, lab results, and AI safety indices.',
        schedule: 'Bi-weekly',
        lastGenerated: 'Feb 15',
        format: ['PDF', 'CSV'],
    },
];

export default function DistrictReports() {
    const { toasts, dismiss, success, info } = useToast();
    const [fromDate, setFromDate] = useState('2026-01-01');
    const [toDate, setToDate] = useState('2026-02-19');

    const handleDownload = (reportTitle: string, format: string) => {
        const slug = reportTitle.toLowerCase().replace(/\s+/g, '_');
        info(`Preparing ${reportTitle} (${format})...`);
        setTimeout(() => {
            success(`${slug}_${fromDate}_to_${toDate}.${format.toLowerCase()} is ready.`);
        }, 2000);
    };

    return (
        <div className="space-y-6">
            <ToastContainer toasts={toasts} dismiss={dismiss} />

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gov-blue">Reports & Downloads</h1>
                    <p className="text-gray-500">Official epidemiological reports and data exports for Nalgonda District</p>
                </div>
            </div>

            {/* Date Range Filter */}
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm flex flex-wrap items-end gap-4">
                <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">From Date</label>
                    <input type="date" className="gov-input" value={fromDate} onChange={e => setFromDate(e.target.value)} />
                </div>
                <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">To Date</label>
                    <input type="date" className="gov-input" value={toDate} onChange={e => setToDate(e.target.value)} />
                </div>
                <p className="text-xs text-gray-400 self-end pb-2.5">All reports will be generated for the selected date range.</p>
            </div>

            {/* Report Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {REPORTS.map(report => (
                    <div key={report.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${report.iconBg}`}>
                            <i className={`${report.icon} text-xl`}></i>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1">{report.title}</h3>
                        <p className="text-xs text-gray-500 mb-2">{report.desc}</p>
                        <div className="flex items-center gap-2 text-[10px] text-gray-400 mb-4">
                            <i className="ri-time-line"></i>
                            <span>{report.schedule}</span>
                            <span>•</span>
                            <span>Last: {report.lastGenerated}</span>
                        </div>
                        <div className="mt-auto space-y-2">
                            {report.format.map(fmt => (
                                <button
                                    key={fmt}
                                    onClick={() => handleDownload(report.title, fmt)}
                                    className="w-full py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gov-blue hover:text-white hover:border-gov-blue transition-all flex items-center justify-center gap-2 font-semibold"
                                >
                                    <i className={fmt === 'PDF' ? 'ri-file-pdf-fill' : fmt === 'CSV' ? 'ri-file-excel-fill' : 'ri-file-chart-fill'}></i>
                                    Download {fmt}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Summary Stats */}
            <div className="bg-gov-blue-dark rounded-xl p-6 text-white">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                    <i className="ri-bar-chart-box-line text-blue-300"></i> District Summary (Selected Period)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[['1,247', 'Total Reports Filed'], ['84', 'Active Alerts'], ['97%', 'ASHA Compliance'], ['3', 'High Risk Zones']].map(([v, l]) => (
                        <div key={l} className="text-center bg-white/5 p-4 rounded-lg border border-white/10">
                            <p className="text-2xl font-bold">{v}</p>
                            <p className="text-xs text-blue-200 mt-1">{l}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
