// Reports & Analytics Module for Super Admin
import React, { useState } from 'react';

interface ReportTemplate {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: string;
    format: 'PDF' | 'CSV' | 'XLSX';
    lastGenerated?: string;
}

export default function Reports() {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const reportTemplates: ReportTemplate[] = [
        {
            id: 'daily-epidemiology',
            name: 'Daily Epidemiological Report',
            description: '24-hour summary of reported symptoms and outbreaks across all districts.',
            icon: 'ri-pulse-line',
            category: 'health',
            format: 'PDF',
            lastGenerated: 'Today, 8:00 AM'
        },
        {
            id: 'district-performance-kpi',
            name: 'District KPI Performance',
            description: 'Compliance, response times, and alert resolution rates by district.',
            icon: 'ri-bar-chart-grouped-line',
            category: 'performance',
            format: 'XLSX',
            lastGenerated: 'Yesterday'
        },
        {
            id: 'water-quality-log',
            name: 'Water Quality Audit Log',
            description: 'Comprehensive log of all water safety tests and contamination alerts.',
            icon: 'ri-drop-line',
            category: 'health',
            format: 'CSV'
        },
        {
            id: 'asha-incentive',
            name: 'ASHA Incentive Sheet',
            description: 'Activity-based incentive calculations for field workers.',
            icon: 'ri-money-rupee-circle-line',
            category: 'admin',
            format: 'XLSX',
            lastGenerated: '1 Feb 2026'
        },
        {
            id: 'inventory-status',
            name: 'Medical Stock & Inventory',
            description: 'Current stock levels of essential medicines at PHC level.',
            icon: 'ri-capsule-line',
            category: 'admin',
            format: 'CSV'
        },
        {
            id: 'system-access-audit',
            name: 'System Access Audit',
            description: 'Security log of user logins, role changes, and access violations.',
            icon: 'ri-shield-keyhole-line',
            category: 'security',
            format: 'PDF',
            lastGenerated: '2 days ago'
        },
        {
            id: 'outbreak-prediction',
            name: 'AI Outbreak Forecast',
            description: 'Predictive analysis report for potential disease hotspots.',
            icon: 'ri-brain-line',
            category: 'health',
            format: 'PDF'
        },
        {
            id: 'user-feedback',
            name: 'Community Feedback Summary',
            description: 'Aggregated feedback and complaints from public portal.',
            icon: 'ri-message-3-line',
            category: 'admin',
            format: 'PDF'
        }
    ];

    const categories = [
        { id: 'all', label: 'All Reports', icon: 'ri-apps-line' },
        { id: 'health', label: 'Health & Surveillance', icon: 'ri-heart-pulse-line' },
        { id: 'performance', label: 'Performance KPIs', icon: 'ri-speed-up-line' },
        { id: 'admin', label: 'Admin & Logistics', icon: 'ri-briefcase-4-line' },
        { id: 'security', label: 'Security & Audit', icon: 'ri-shield-check-line' },
    ];

    const filteredReports = selectedCategory === 'all'
        ? reportTemplates
        : reportTemplates.filter((r) => r.category === selectedCategory);

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Intelligence & Reporting</h2>
                    <p className="text-sm text-slate-500 font-medium mt-0.5">
                        Generate actionable insights from system data
                    </p>
                </div>
                <button className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-all flex items-center space-x-2">
                    <i className="ri-add-line"></i>
                    <span>Build Custom Report</span>
                </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Reports Generated', value: '247', sub: 'This Month', icon: 'ri-file-copy-2-line', color: 'bg-blue-500' },
                    { label: 'Pending Schedules', value: '12', sub: 'Next: 2h 15m', icon: 'ri-calendar-todo-line', color: 'bg-indigo-500' },
                    { label: 'Data Points Processed', value: '1.2M', sub: 'Live Feed', icon: 'ri-database-2-line', color: 'bg-teal-500' },
                    { label: 'Avg Generation Time', value: '1.4s', sub: 'Optimal', icon: 'ri-timer-flash-line', color: 'bg-emerald-500' },
                ].map((s, i) => (
                    <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl ${s.color} text-white flex items-center justify-center shadow-lg shadow-${s.color}/30`}>
                            <i className={`${s.icon} text-2xl`}></i>
                        </div>
                        <div>
                            <h4 className="text-2xl font-black text-slate-900">{s.value}</h4>
                            <p className="text-[10px] font-bold text-slate-400 uppercase">{s.label}</p>
                            <p className="text-[10px] font-bold text-slate-400 mt-1.5 bg-slate-50 px-2 py-0.5 rounded w-fit">{s.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Reports Workspace */}
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Categories */}
                <div className="lg:w-64 flex-shrink-0 space-y-2">
                    <h3 className="px-4 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">Report Categories</h3>
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setSelectedCategory(cat.id)}
                            className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-bold transition-all
                                ${selectedCategory === cat.id
                                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-200'
                                    : 'text-slate-500 hover:bg-white hover:text-slate-900'}`}
                        >
                            <i className={`${cat.icon} text-lg mr-3 ${selectedCategory === cat.id ? 'text-teal-400' : 'opacity-70'}`}></i>
                            {cat.label}
                            {selectedCategory === cat.id && <i className="ri-arrow-right-s-line ml-auto opacity-50"></i>}
                        </button>
                    ))}

                    <div className="mt-8 px-4">
                        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-5 text-white text-center shadow-lg">
                            <i className="ri-robot-line text-4xl mb-3 block opacity-80"></i>
                            <h4 className="font-bold text-sm mb-1">AI Report Assistant</h4>
                            <p className="text-[10px] opacity-80 mb-3 leading-relaxed">Ask AI to generate complex cross-referenced reports instantly.</p>
                            <button className="w-full py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold transition-colors">Try AI Query</button>
                        </div>
                    </div>
                </div>

                {/* Templates Grid */}
                <div className="flex-1">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredReports.map((report) => (
                            <div key={report.id} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-500 group-hover:bg-slate-900 group-hover:text-white flex items-center justify-center transition-all">
                                        <i className={`${report.icon} text-2xl`}></i>
                                    </div>
                                    <div className="flex gap-2">
                                        <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase border
                                            ${report.format === 'PDF' ? 'bg-red-50 text-red-600 border-red-100' :
                                                report.format === 'XLSX' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                    'bg-blue-50 text-blue-600 border-blue-100'}`}>
                                            {report.format}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-primary transition-colors">{report.name}</h3>
                                <p className="text-xs text-slate-500 leading-relaxed mb-6">{report.description}</p>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase">
                                        {report.lastGenerated ? `Last run: ${report.lastGenerated}` : 'Never run'}
                                    </span>
                                    <button className="flex items-center justify-center w-8 h-8 rounded-lg bg-slate-100 text-slate-600 hover:bg-primary hover:text-white transition-all">
                                        <i className="ri-download-2-line"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
