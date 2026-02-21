// System Command Center - Super Admin Dashboard
import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockSystemMetrics, mockAuditLogs, mockAIModels, mockSecurityMetrics, mockDistricts, mockUsers, mockPHCs } from '../../mocks/admin-mock-data';
import StatCard from '../../components/admin/StatCard';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';
import { useToast } from '../../utils/useToast';
import ToastContainer from '../../components/feature/ToastContainer';

interface ChatMessage {
    role: 'user' | 'assistant';
    text: string;
}

const AI_RESPONSES: Record<string, string> = {
    'inactive asha': `Found 12 inactive ASHA workers (no login >30 days):\n• Sunita Devi (Majuli) – 45 days\n• Meera Chandra (Jorhat) – 38 days\n• Priya Gogoi (Nagaon) – 33 days\n…and 9 more.\n\n⚡ Recommendation: Send re-engagement SMS or schedule supervisor follow-up.`,
    'malaria': `District-level Malaria Spike Analysis:\n🔴 Nagaon: +42% (7-day trend rising)\n🟠 Cachar: +18% (seasonal expected)\n🟢 Jorhat: -5% (stable)\n\n⚡ Nagaon requires immediate fogging campaign and ASHA mobilization.`,
    'export': `Generating export for last month's alert logs...\n✅ 847 alerts processed\n📄 File ready: alert_logs_jan2026.csv\n\nCategories: Outbreak (312), Water Quality (198), Compliance (337)`,
    'default': `I can help with:\n• "Show inactive ASHA workers in last 30 days"\n• "Which district has highest malaria spike?"\n• "Export last month alert logs"\n• "System health summary"\n• "Top 5 high-risk clusters"`,
};

// Chart data sets
const activityData7 = [
    { name: 'Mon', reports: 120, alerts: 40 },
    { name: 'Tue', reports: 132, alerts: 30 },
    { name: 'Wed', reports: 101, alerts: 55 },
    { name: 'Thu', reports: 134, alerts: 45 },
    { name: 'Fri', reports: 190, alerts: 60 },
    { name: 'Sat', reports: 230, alerts: 80 },
    { name: 'Sun', reports: 210, alerts: 70 },
];

const activityData30 = [
    { name: 'W1', reports: 680, alerts: 210 },
    { name: 'W2', reports: 720, alerts: 195 },
    { name: 'W3', reports: 810, alerts: 240 },
    { name: 'W4', reports: 930, alerts: 285 },
];

const userGrowthData = [
    { name: 'Week 1', users: 1500 },
    { name: 'Week 2', users: 1650 },
    { name: 'Week 3', users: 1800 },
    { name: 'Week 4', users: 1950 },
];

export default function SuperAdminDashboard() {
    const navigate = useNavigate();
    const { toasts, dismiss, success, info } = useToast();
    const [riskThreshold, setRiskThreshold] = useState(75);
    const [selectedModel, setSelectedModel] = useState(mockAIModels[0].id);
    const selectedAI = mockAIModels.find((m) => m.id === selectedModel);
    const [aiChatOpen, setAiChatOpen] = useState(false);
    const [chatInput, setChatInput] = useState('');
    const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
        { role: 'assistant', text: 'Hello, Super Admin. I am your AI governance assistant. Ask me anything about the system.' },
    ]);
    const chatEndRef = useRef<HTMLDivElement>(null);
    const [chartPeriod, setChartPeriod] = useState('7');
    const [showHistoricalModal, setShowHistoricalModal] = useState(false);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [chatMessages]);

    const recentAnomalies = mockAuditLogs
        .filter((log) => log.isAnomalous || log.riskLevel === 'high')
        .slice(0, 5);

    const handleMetricClick = (path?: string) => {
        if (path) navigate(path);
    };

    const handleChatSend = () => {
        if (!chatInput.trim()) return;
        const userMsg = chatInput.trim();
        setChatMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setChatInput('');

        setTimeout(() => {
            const lc = userMsg.toLowerCase();
            let response = AI_RESPONSES['default'];
            if (lc.includes('inactive') || lc.includes('asha')) response = AI_RESPONSES['inactive asha'];
            else if (lc.includes('malaria') || lc.includes('spike') || lc.includes('district')) response = AI_RESPONSES['malaria'];
            else if (lc.includes('export') || lc.includes('log')) response = AI_RESPONSES['export'];
            setChatMessages(prev => [...prev, { role: 'assistant', text: response }]);
        }, 800);
    };

    const handleExportMasterReport = () => {
        info('Generating master report... Download will start shortly.');
        setTimeout(() => success('alert_master_report_feb2026.pdf is ready for download.'), 2200);
    };

    const totalAshaWorkers = mockUsers.filter(u => u.role === 'ASHA_WORKER').length;
    const activeToday = mockUsers.filter(u => {
        const last = new Date(u.lastLogin).getTime();
        return Date.now() - last < 86400000;
    }).length;

    const activityData = chartPeriod === '7' ? activityData7 : activityData30;

    return (
        <div className="space-y-6 animate-fadeIn">
            <ToastContainer toasts={toasts} dismiss={dismiss} />

            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold text-gray-900 tracking-tight">
                        System Command Center
                    </h2>
                    <p className="text-gray-500 text-sm mt-0.5">
                        <span className="inline-block w-2 h-2 rounded-full bg-gov-green mr-2 animate-pulse"></span>
                        Real-time Surveillance Stream Active
                    </p>
                </div>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={() => setShowHistoricalModal(true)}
                        className="gov-btn-secondary flex items-center space-x-2"
                    >
                        <i className="ri-history-line"></i>
                        <span>Historical Data</span>
                    </button>
                    <button
                        onClick={handleExportMasterReport}
                        className="gov-btn flex items-center space-x-2"
                    >
                        <i className="ri-download-cloud-2-line"></i>
                        <span>Export Master Report</span>
                    </button>
                </div>
            </div>

            {/* Quick Stat Strip */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                    { label: 'Total Districts', value: mockDistricts.length, icon: 'ri-building-4-fill', color: 'bg-blue-600' },
                    { label: 'Total PHCs', value: mockPHCs.length, icon: 'ri-hospital-fill', color: 'bg-gov-blue' },
                    { label: 'ASHA Workers', value: totalAshaWorkers, icon: 'ri-nurse-fill', color: 'bg-purple-600' },
                    { label: 'Active Today', value: activeToday, icon: 'ri-user-follow-fill', color: 'bg-gov-green' },
                    { label: 'System Health', value: '100%', icon: 'ri-heart-pulse-fill', color: 'bg-green-600' },
                ].map((s, i) => (
                    <div key={i} className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-3 shadow-sm hover:shadow-md hover:border-gray-300 transition-all">
                        <div className={`w-9 h-9 rounded-lg ${s.color} flex items-center justify-center text-white`}>
                            <i className={`${s.icon} text-lg`}></i>
                        </div>
                        <div>
                            <p className="gov-stat-label">{s.label}</p>
                            <p className="text-lg font-bold text-gray-900 leading-none mt-0.5">{s.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts & Map Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Reports Trend Chart */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 p-5 flex flex-col">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h3 className="text-base font-bold text-gray-900">System Activity Trends</h3>
                            <p className="text-xs text-gray-500">Reports submitted vs Alerts generated</p>
                        </div>
                        <select
                            className="gov-select w-auto !py-1.5 !px-3 !text-xs"
                            value={chartPeriod}
                            onChange={e => setChartPeriod(e.target.value)}
                        >
                            <option value="7">Last 7 Days</option>
                            <option value="30">Last 30 Days</option>
                        </select>
                    </div>
                    <div className="flex-1 min-h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={activityData}>
                                <defs>
                                    <linearGradient id="colorReports" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#003366" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#003366" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorAlerts" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#2E7D32" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ stroke: '#d1d5db', strokeWidth: 1 }}
                                />
                                <Area type="monotone" dataKey="reports" stroke="#003366" fillOpacity={1} fill="url(#colorReports)" strokeWidth={2} />
                                <Area type="monotone" dataKey="alerts" stroke="#2E7D32" fillOpacity={1} fill="url(#colorAlerts)" strokeWidth={2} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Platform Usage / User Growth */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-5 flex flex-col">
                    <div className="mb-4">
                        <h3 className="text-base font-bold text-gray-900">Platform Growth</h3>
                        <p className="text-xs text-gray-500">Active users over time</p>
                    </div>
                    <div className="flex-1 min-h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={userGrowthData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                                <Tooltip
                                    cursor={{ fill: '#f1f5f9', radius: 4 }}
                                    contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Bar dataKey="users" fill="#003366" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                        <div>
                            <p className="text-2xl font-bold text-gray-900">1,950</p>
                            <p className="gov-stat-label">Total Users</p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm font-semibold text-gov-green flex items-center gap-1">
                                <i className="ri-arrow-up-line"></i> 12.5%
                            </p>
                            <p className="text-[10px] text-gray-400">vs last month</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Analysis & System Status Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* AI & Security Column */}
                <div className="space-y-4">
                    {/* AI Predictions Box */}
                    <div className="bg-gov-blue-dark rounded-lg p-5 text-white shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <i className="ri-robot-fill text-8xl"></i>
                        </div>
                        <div className="relative z-10">
                            <h3 className="font-bold text-base mb-4 flex items-center gap-2">
                                <i className="ri-brain-line text-blue-300"></i> AI Predictive Insights
                            </h3>
                            <div className="space-y-3">
                                {mockDistricts.slice(0, 3).map(d => {
                                    const prob = d.riskIndex + Math.floor(Math.random() * 15);
                                    return (
                                        <div key={d.id}>
                                            <div className="flex justify-between text-xs mb-1">
                                                <span className="font-semibold text-blue-200">{d.name}</span>
                                                <span className={`${prob > 70 ? 'text-red-300' : 'text-amber-300'} font-semibold`}>{Math.min(prob, 100)}% Risk</span>
                                            </div>
                                            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${prob > 70 ? 'bg-red-500' : 'bg-amber-500'}`} style={{ width: `${Math.min(prob, 100)}%` }}></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <button onClick={() => navigate('/admin/ai-config')} className="mt-4 w-full py-2 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-semibold transition-all border border-white/10">
                                Configure Model Parameters
                            </button>
                        </div>
                    </div>

                    {/* Security Health */}
                    <div className="bg-white border border-gray-200 rounded-lg p-5 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="font-bold text-gray-900 text-sm">Security Health</h3>
                            <span className="gov-badge gov-badge-green">98/100</span>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <div className="p-3 bg-red-50 rounded-lg border border-red-200">
                                <p className="text-2xl font-bold text-red-600">{mockSecurityMetrics.vulnerabilities.critical}</p>
                                <p className="gov-stat-label text-red-500">Critical</p>
                            </div>
                            <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                                <p className="text-2xl font-bold text-amber-600">{mockSecurityMetrics.vulnerabilities.high}</p>
                                <p className="gov-stat-label text-amber-500">High Priority</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Priority Alerts Table */}
                <div className="xl:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden flex flex-col">
                    <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                        <div>
                            <h3 className="font-bold text-gray-900">Priority Anomaly Logs</h3>
                            <p className="text-xs text-gray-500">Live feed of flagged system activities</p>
                        </div>
                        <button onClick={() => navigate('/admin/logs')} className="text-xs font-semibold text-gov-blue hover:text-gov-blue-light">View All Logs →</button>
                    </div>
                    <div className="flex-1 overflow-x-auto">
                        <table className="gov-table">
                            <thead>
                                <tr>
                                    <th>Time</th>
                                    <th>User / Actor</th>
                                    <th>Event</th>
                                    <th>Risk</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentAnomalies.map((log) => (
                                    <tr key={log.id}>
                                        <td className="whitespace-nowrap font-mono text-xs text-gray-500">
                                            {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </td>
                                        <td>
                                            <p className="text-xs font-semibold text-gray-800">{log.userName}</p>
                                            <p className="text-[10px] text-gray-400">{log.userRole}</p>
                                        </td>
                                        <td>
                                            <p className="text-xs text-gray-700">{log.details}</p>
                                        </td>
                                        <td>
                                            <span className={`gov-badge ${log.riskLevel === 'high' ? 'gov-badge-red' : 'gov-badge-amber'}`}>
                                                {log.riskLevel}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Historical Data Modal */}
            {showHistoricalModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl mx-4">
                        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                <i className="ri-history-line text-gov-blue"></i> Historical Data Explorer
                            </h3>
                            <button onClick={() => setShowHistoricalModal(false)} className="text-gray-400 hover:text-gray-600"><i className="ri-close-line text-xl"></i></button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">From Date</label>
                                    <input type="date" className="gov-input" defaultValue="2026-01-01" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-gray-600 mb-1">To Date</label>
                                    <input type="date" className="gov-input" defaultValue="2026-02-19" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Data Category</label>
                                <select className="gov-select w-full">
                                    <option>All Reports & Alerts</option>
                                    <option>Symptom Reports Only</option>
                                    <option>Water Quality Events</option>
                                    <option>ASHA Activity Logs</option>
                                    <option>Security Events</option>
                                </select>
                            </div>
                            <div className="grid grid-cols-3 gap-3 pt-2">
                                {[['1,247', 'Reports Filed'], ['384', 'Alerts Raised'], ['92%', 'Resolution Rate']].map(([v, l]) => (
                                    <div key={l} className="bg-gray-50 rounded-lg p-3 text-center border border-gray-100">
                                        <p className="text-xl font-bold text-gray-900">{v}</p>
                                        <p className="text-[10px] text-gray-500 mt-0.5">{l}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-100 flex gap-2 justify-end">
                            <button onClick={() => setShowHistoricalModal(false)} className="gov-btn-secondary px-4 py-2 text-sm">Cancel</button>
                            <button onClick={() => { setShowHistoricalModal(false); info('Generating historical report...'); setTimeout(() => success('Historical data export ready.'), 2000); }} className="gov-btn px-4 py-2 text-sm">
                                <i className="ri-download-cloud-2-line mr-1"></i> Export Range
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Floating AI Chat */}
            <div className="fixed bottom-6 right-6 z-50">
                {aiChatOpen ? (
                    <div className="w-96 bg-white rounded-lg shadow-2xl border border-gray-200 flex flex-col overflow-hidden animate-fadeIn">
                        <div className="bg-gov-blue p-4 flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-white/15 rounded-lg flex items-center justify-center">
                                    <i className="ri-robot-fill text-white"></i>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold text-white">AI Assistant</p>
                                    <p className="text-[9px] text-blue-200">Governance Mode Enabled</p>
                                </div>
                            </div>
                            <button onClick={() => setAiChatOpen(false)} className="text-white/60 hover:text-white"><i className="ri-close-line"></i></button>
                        </div>
                        <div className="flex-1 overflow-y-auto p-4 space-y-3 max-h-72 bg-gray-50">
                            {chatMessages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[85%] px-3 py-2 rounded-lg text-xs leading-relaxed whitespace-pre-line ${msg.role === 'user' ? 'bg-gov-blue text-white' : 'bg-white border border-gray-200 text-gray-700'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            <div ref={chatEndRef}></div>
                        </div>
                        <div className="p-3 border-t border-gray-100 flex gap-2">
                            <input type="text" placeholder="Ask System AI..." className="gov-input !py-2 !text-xs"
                                value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleChatSend()} />
                            <button onClick={handleChatSend} className="p-2 bg-gov-blue text-white rounded-lg hover:bg-gov-blue-light transition-colors"><i className="ri-send-plane-fill"></i></button>
                        </div>
                    </div>
                ) : (
                    <button onClick={() => setAiChatOpen(true)} className="w-14 h-14 bg-gov-blue text-white rounded-full shadow-lg hover:scale-105 transition-transform flex items-center justify-center">
                        <i className="ri-robot-fill text-2xl"></i>
                    </button>
                )}
            </div>
        </div>
    );
}
