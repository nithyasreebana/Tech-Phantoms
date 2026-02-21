import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CommunityLayout from '../../components/layout/CommunityLayout';

interface Submission {
    id: string;
    type: 'Symptom' | 'Water';
    date: string;
    timestamp: number;
    status: 'Submitted' | 'Under Review' | 'Verified' | 'Closed';
    details: string;
    location: string;
    patientName?: string;
    severity?: string;
}

function downloadSubmissionReport(sub: Submission): void {
    const lines = [
        `=== ${sub.type === 'Symptom' ? 'HEALTH SYMPTOM REPORT' : 'WATER QUALITY REPORT'} ===`,
        `Report ID   : ${sub.id}`,
        `Date        : ${sub.date}`,
        `Type        : ${sub.type}`,
        `Status      : ${sub.status}`,
        '',
        '--- DETAILS ---',
        `Description : ${sub.details}`,
        `Location    : ${sub.location}`,
        sub.patientName ? `Patient     : ${sub.patientName}` : '',
        sub.severity ? `Severity    : ${sub.severity}` : '',
        '',
        'Smart Community Health Surveillance System',
        'Government of India Initiative',
    ].filter(l => l !== undefined);
    const blob = new Blob([lines.join('\n')], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Report_${sub.id}_${sub.date}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

const STATUS_CONFIG = {
    'Submitted': { badge: 'gov-badge-blue', dot: 'bg-blue-500' },
    'Under Review': { badge: 'gov-badge-amber', dot: 'bg-amber-500' },
    'Verified': { badge: 'gov-badge-green', dot: 'bg-green-500' },
    'Closed': { badge: 'gov-badge-gray', dot: 'bg-gray-400' },
};

export default function SubmissionsPage() {
    const navigate = useNavigate();
    const { user: _user } = useAuth();
    const [filter, setFilter] = useState<'All' | 'Symptom' | 'Water'>('All');

    const [submissions, setSubmissions] = useState<Submission[]>([
        {
            id: 'RPT-001',
            type: 'Symptom',
            date: '2026-02-11',
            timestamp: Date.now() - 15 * 60 * 1000,
            status: 'Submitted',
            details: 'Fever, Diarrhea, Mild dehydration',
            location: 'Village A, Block B',
            patientName: 'Ramesh Kumar',
            severity: 'Moderate',
        },
        {
            id: 'RPT-002',
            type: 'Water',
            date: '2026-02-11',
            timestamp: Date.now() - 45 * 60 * 1000,
            status: 'Under Review',
            details: 'Turbid water in community well, unusual odor',
            location: 'Village A, Block B',
        },
        {
            id: 'RPT-003',
            type: 'Symptom',
            date: '2026-02-10',
            timestamp: Date.now() - 24 * 60 * 60 * 1000,
            status: 'Verified',
            details: 'Vomiting, Abdominal pain',
            location: 'Village A, Block B',
            patientName: 'Priya Devi',
            severity: 'Severe',
        },
        {
            id: 'RPT-004',
            type: 'Water',
            date: '2026-02-08',
            timestamp: Date.now() - 3 * 24 * 60 * 60 * 1000,
            status: 'Closed',
            details: 'Color change in pond water, green tinge',
            location: 'Village B, Block C',
        },
    ]);

    const canEdit = (sub: Submission) => {
        const hoursElapsed = (Date.now() - sub.timestamp) / (1000 * 60 * 60);
        return hoursElapsed < 1 && sub.status !== 'Verified' && sub.status !== 'Closed';
    };

    const canDelete = (sub: Submission) => {
        const minsElapsed = (Date.now() - sub.timestamp) / (1000 * 60);
        return minsElapsed < 30 && sub.status !== 'Verified' && sub.status !== 'Closed';
    };

    const handleDelete = (id: string) => {
        if (window.confirm('Are you sure you want to delete this submission?')) {
            setSubmissions(submissions.filter(s => s.id !== id));
        }
    };

    const filtered = filter === 'All' ? submissions : submissions.filter(s => s.type === filter);

    return (
        <CommunityLayout>
            <div className="space-y-5 animate-fadeIn">
                {/* Page Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900">My Submissions</h1>
                        <p className="text-sm text-gray-500 mt-0.5">Track and manage your health and water reports</p>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <button
                            onClick={() => navigate('/report-symptoms')}
                            className="gov-btn flex items-center gap-2"
                        >
                            <i className="ri-capsule-line" />
                            Report Symptoms
                        </button>
                        <button
                            onClick={() => navigate('/water-report')}
                            className="gov-btn-success flex items-center gap-2"
                        >
                            <i className="ri-drop-line" />
                            Report Water Issue
                        </button>
                    </div>
                </div>

                {/* Stats Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                        { label: 'Total', value: submissions.length, color: 'text-gray-800', bg: 'bg-gray-50 border-gray-200' },
                        { label: 'Submitted', value: submissions.filter(s => s.status === 'Submitted').length, color: 'text-blue-700', bg: 'bg-blue-50 border-blue-200' },
                        { label: 'Under Review', value: submissions.filter(s => s.status === 'Under Review').length, color: 'text-amber-700', bg: 'bg-amber-50 border-amber-200' },
                        { label: 'Verified', value: submissions.filter(s => s.status === 'Verified').length, color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
                    ].map(stat => (
                        <div key={stat.label} className={`${stat.bg} rounded-lg p-4 border`}>
                            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                            <p className="text-xs text-gray-500 font-medium mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Filter Tabs */}
                <div className="flex gap-2">
                    {(['All', 'Symptom', 'Water'] as const).map(f => (
                        <button
                            key={f}
                            onClick={() => setFilter(f)}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${filter === f
                                    ? 'bg-gov-blue text-white border-gov-blue'
                                    : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                                }`}
                        >
                            {f === 'All' ? 'All Reports' : f === 'Symptom' ? '🩺 Symptom' : '💧 Water'}
                        </button>
                    ))}
                </div>

                {/* Submissions Cards */}
                <div className="space-y-3">
                    {filtered.length === 0 ? (
                        <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-16 text-center">
                            <div className="w-14 h-14 bg-gray-50 rounded-lg flex items-center justify-center mx-auto mb-4">
                                <i className="ri-clipboard-line text-3xl text-gray-300" />
                            </div>
                            <h3 className="font-bold text-gray-700">No submissions yet</h3>
                            <p className="text-gray-400 text-sm mt-1">Your health and water reports will appear here</p>
                        </div>
                    ) : (
                        filtered.map(sub => {
                            const statusCfg = STATUS_CONFIG[sub.status];
                            return (
                                <div key={sub.id} className="bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 transition-all p-4">
                                    <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                                        {/* Type Icon */}
                                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${sub.type === 'Symptom' ? 'bg-blue-50' : 'bg-green-50'}`}>
                                            <i className={`${sub.type === 'Symptom' ? 'ri-capsule-line text-blue-500' : 'ri-drop-line text-green-600'} text-lg`} />
                                        </div>

                                        {/* Content */}
                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-wrap items-center gap-2 mb-1">
                                                <span className={`gov-badge ${sub.type === 'Symptom' ? 'gov-badge-blue' : 'gov-badge-green'}`}>
                                                    {sub.type}
                                                </span>
                                                <span className={`gov-badge ${statusCfg.badge} flex items-center gap-1`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${statusCfg.dot}`} />
                                                    {sub.status}
                                                </span>
                                                {sub.severity && (
                                                    <span className={`gov-badge ${sub.severity === 'Severe' ? 'gov-badge-red' : sub.severity === 'Moderate' ? 'gov-badge-amber' : 'gov-badge-green'}`}>
                                                        {sub.severity}
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-sm font-semibold text-gray-800 truncate">{sub.details}</p>
                                            <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-gray-400">
                                                <span className="flex items-center gap-1">
                                                    <i className="ri-calendar-line" />{sub.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <i className="ri-map-pin-line" />{sub.location}
                                                </span>
                                                {sub.patientName && (
                                                    <span className="flex items-center gap-1">
                                                        <i className="ri-user-line" />{sub.patientName}
                                                    </span>
                                                )}
                                                <span className="font-mono text-gray-300">{sub.id}</span>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <button
                                                onClick={() => downloadSubmissionReport(sub)}
                                                className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-50 hover:bg-gov-blue-50 text-gray-600 hover:text-gov-blue rounded-lg text-xs font-semibold border border-gray-200 hover:border-gov-blue-200 transition-all"
                                                title="Download Report"
                                            >
                                                <i className="ri-download-2-line" />
                                                <span className="hidden sm:inline">Download</span>
                                            </button>
                                            <button
                                                disabled={!canEdit(sub)}
                                                className={`p-2 rounded-lg transition-all border ${canEdit(sub) ? 'bg-blue-50 text-blue-500 hover:bg-blue-100 border-blue-200' : 'text-gray-200 bg-gray-50 border-gray-100 cursor-not-allowed'}`}
                                                title={canEdit(sub) ? 'Edit Submission' : 'Editing disabled (1hr limit or verified)'}
                                            >
                                                <i className="ri-edit-line text-base" />
                                            </button>
                                            <button
                                                onClick={() => canDelete(sub) && handleDelete(sub.id)}
                                                disabled={!canDelete(sub)}
                                                className={`p-2 rounded-lg transition-all border ${canDelete(sub) ? 'bg-red-50 text-red-500 hover:bg-red-100 border-red-200' : 'text-gray-200 bg-gray-50 border-gray-100 cursor-not-allowed'}`}
                                                title={canDelete(sub) ? 'Delete Submission' : 'Deletion disabled (30m limit)'}
                                            >
                                                <i className="ri-delete-bin-line text-base" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>

                {/* Rules Banner */}
                <div className="gov-alert-info rounded-lg">
                    <h4 className="text-xs font-bold text-gov-blue-700 uppercase tracking-wide mb-3">Submission Rules</h4>
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { icon: 'ri-time-line', title: 'Edit Window', desc: 'Reports can be edited within 1 hour of submission.' },
                            { icon: 'ri-delete-bin-line', title: 'Delete Window', desc: 'Reports can be deleted within 30 minutes of submission.' },
                            { icon: 'ri-shield-check-line', title: 'Locked Status', desc: 'Verified or closed reports cannot be modified.' },
                        ].map(rule => (
                            <div key={rule.title} className="flex items-start gap-3">
                                <i className={`${rule.icon} text-gov-blue mt-0.5 flex-shrink-0`} />
                                <div>
                                    <p className="text-xs font-semibold text-gray-800">{rule.title}</p>
                                    <p className="text-xs text-gov-blue-700/70 mt-0.5">{rule.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </CommunityLayout>
    );
}
