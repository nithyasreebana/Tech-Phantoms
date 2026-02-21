// System Announcements & Broadcast Module
import React, { useState } from 'react';

interface Announcement {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'warning' | 'critical' | 'success';
    target: 'all' | 'staff' | 'public' | 'district_admins';
    status: 'scheduled' | 'sent' | 'draft';
    scheduledFor?: string;
    sentAt?: string;
    author: string;
}

export default function Announcements() {
    const [filter, setFilter] = useState('all');

    // Mock Data
    const announcements: Announcement[] = [
        {
            id: 'anc-1',
            title: 'System Maintenance Scheduled',
            message: 'The platform will be down for upgrades on Sunday (24th Feb) from 2:00 AM to 4:00 AM IST.',
            type: 'warning',
            target: 'all',
            status: 'scheduled',
            scheduledFor: '2026-02-22T10:00:00Z',
            author: 'Rajesh Kumar'
        },
        {
            id: 'anc-2',
            title: 'New Malaria Protocol Released',
            message: 'All ASHA workers are required to review the updated malaria rapid testing guidelines immediately.',
            type: 'critical',
            target: 'staff',
            status: 'sent',
            sentAt: '2026-02-18T09:30:00Z',
            author: 'Dr. Anita Sharma'
        },
        {
            id: 'anc-3',
            title: 'Pulse Polio Drive Success',
            message: 'Congratulations to all districts for achieving 98% coverage in the recent drive.',
            type: 'success',
            target: 'all',
            status: 'sent',
            sentAt: '2026-02-15T14:15:00Z',
            author: 'Rajesh Kumar'
        },
        {
            id: 'anc-4',
            title: 'Weather Alert: Heavy Rainfall',
            message: 'Flood warnings issued for Cachar district. Ensure emergency stocks are replenished.',
            type: 'info',
            target: 'district_admins',
            status: 'draft',
            author: 'System AI'
        }
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">System Broadcasts</h2>
                    <p className="text-sm text-slate-500 font-medium">Manage alerts, notifications, and public announcements</p>
                </div>
                <button className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-all flex items-center space-x-2">
                    <i className="ri-megaphone-line"></i>
                    <span>New Broadcast</span>
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Compose Area */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-emerald-500"></div>
                        <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                            <i className="ri-edit-2-line text-teal-500"></i> Compose Message
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Broadcast Type</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all focus:ring-2 focus:ring-slate-200">
                                        <div className="w-2 h-2 rounded-full bg-blue-500"></div> Info
                                    </button>
                                    <button className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
                                        <div className="w-2 h-2 rounded-full bg-amber-500"></div> Warning
                                    </button>
                                    <button className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
                                        <div className="w-2 h-2 rounded-full bg-red-500"></div> Critical
                                    </button>
                                    <button className="flex items-center justify-center gap-2 py-2 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500"></div> Success
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Target Audience</label>
                                <select className="w-full bg-slate-50 border-none rounded-xl text-sm font-medium py-2.5 focus:ring-2 focus:ring-teal-500">
                                    <option value="all">Entire Network (Public + Staff)</option>
                                    <option value="staff">All Staff (Admins, PHC, ASHA)</option>
                                    <option value="district_admins">District Admins Only</option>
                                    <option value="public">Public Portal Only</option>
                                </select>
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Title</label>
                                <input type="text" placeholder="Brief subject line..." className="w-full bg-slate-50 border-none rounded-xl text-sm py-2.5 focus:ring-2 focus:ring-teal-500" />
                            </div>

                            <div>
                                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 block">Message Content</label>
                                <textarea rows={4} placeholder="Type your broadcast message here..." className="w-full bg-slate-50 border-none rounded-xl text-sm py-2.5 resize-none focus:ring-2 focus:ring-teal-500"></textarea>
                            </div>

                            <div className="pt-2 flex gap-3">
                                <button className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50 transition-all">Save Draft</button>
                                <button className="flex-1 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10">Send Broadcast</button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-2xl p-6 text-white border border-slate-800 shadow-xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center">
                                <i className="ri-notification-badge-line text-teal-400 text-xl"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Channel Status</h4>
                                <p className="text-[10px] text-slate-400">Real-time delivery limits</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-xs font-medium">
                                <span className="text-slate-400">SMS Gateway</span>
                                <span className="text-emerald-400">Operational</span>
                            </div>
                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[90%]"></div>
                            </div>

                            <div className="flex justify-between text-xs font-medium pt-2">
                                <span className="text-slate-400">Email Server</span>
                                <span className="text-emerald-400">98% Deliv.</span>
                            </div>
                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[98%]"></div>
                            </div>

                            <div className="flex justify-between text-xs font-medium pt-2">
                                <span className="text-slate-400">Push Notif.</span>
                                <span className="text-amber-400">High Load</span>
                            </div>
                            <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-amber-500 h-full w-[65%]"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* History List */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full min-h-[600px]">
                        <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                            <h3 className="font-bold text-slate-900 text-sm">Broadcast History</h3>
                            <div className="flex gap-2">
                                <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">Sent</button>
                                <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">Scheduled</button>
                                <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">Drafts</button>
                            </div>
                        </div>

                        <div className="divide-y divide-slate-50">
                            {announcements.map((item) => (
                                <div key={item.id} className="p-6 hover:bg-slate-50 transition-colors group">
                                    <div className="flex justify-between items-start mb-2">
                                        <div className="flex items-center gap-3">
                                            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider border
                                                ${item.type === 'critical' ? 'bg-red-50 text-red-600 border-red-100' :
                                                    item.type === 'warning' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                                        item.type === 'success' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                                                            'bg-blue-50 text-blue-600 border-blue-100'}`}>
                                                {item.type}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                                <i className="ri-group-line"></i> {item.target.replace('_', ' ')}
                                            </span>
                                        </div>
                                        <div className="text-right">
                                            {item.status === 'scheduled' ? (
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                                                    <i className="ri-time-line"></i> Scheduled
                                                </span>
                                            ) : item.status === 'draft' ? (
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded-full">
                                                    <i className="ri-file-edit-line"></i> Draft
                                                </span>
                                            ) : (
                                                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                                                    <i className="ri-check-double-line"></i> Sent
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <h4 className="text-base font-bold text-slate-900 mb-1">{item.title}</h4>
                                    <p className="text-xs text-slate-500 leading-relaxed mb-3">{item.message}</p>

                                    <div className="flex items-center justify-between mt-4 text-[10px] font-medium text-slate-400 border-t border-slate-50 pt-3 opacity-80 group-hover:opacity-100 transition-opacity">
                                        <span>
                                            {item.status === 'scheduled'
                                                ? `Will send on: ${new Date(item.scheduledFor!).toLocaleString()}`
                                                : item.status === 'sent'
                                                    ? `Sent on: ${new Date(item.sentAt!).toLocaleString()}`
                                                    : 'Last edited: Just now'}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <i className="ri-user-smile-line"></i> {item.author}
                                        </span>
                                    </div>

                                    <div className="mt-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:text-blue-600 transition-all">Duplicate</button>
                                        <button className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:text-red-600 transition-all">Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
