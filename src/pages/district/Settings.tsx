import React, { useState } from 'react';
import { useToast } from '../../utils/useToast';
import ToastContainer from '../../components/feature/ToastContainer';

export default function DistrictSettings() {
    const { toasts, dismiss, success } = useToast();

    const [notifPrefs, setNotifPrefs] = useState({ sms: true, email: true, pushNotif: false });
    const [reportSchedule, setReportSchedule] = useState({ daily: true, weekly: true, monthly: false, time: '08:00' });
    const [alertThresholds, setAlertThresholds] = useState({ riskScore: 70, waterTurbidity: 5, caseSpike: 20 });
    const [integrations, setIntegrations] = useState({ smsGateway: 'gov-sms-api.in', webhookUrl: 'https://district.health.gov.in/webhook', apiKey: '••••••••••••XXXX' });

    const handleSave = (section: string) => {
        success(`${section} settings saved successfully.`);
    };

    return (
        <div className="space-y-6">
            <ToastContainer toasts={toasts} dismiss={dismiss} />

            <div>
                <h1 className="text-2xl font-bold text-gov-blue">District Settings</h1>
                <p className="text-gray-500">System configuration and regional preferences for Nalgonda District</p>
            </div>

            {/* Notification Preferences */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-gov-blue">
                        <i className="ri-notification-3-fill text-xl"></i>
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900">Notification Preferences</h2>
                        <p className="text-xs text-gray-500">Choose how you receive alerts and system notifications</p>
                    </div>
                </div>
                <div className="space-y-4">
                    {[
                        { label: 'SMS Notifications', desc: 'Receive critical alerts via SMS to registered mobile', key: 'sms' as const },
                        { label: 'Email Digest', desc: 'Daily summary email with district health metrics', key: 'email' as const },
                        { label: 'Push Notifications', desc: 'Browser push notifications for real-time updates', key: 'pushNotif' as const },
                    ].map(item => (
                        <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <div>
                                <p className="text-sm font-semibold text-gray-800">{item.label}</p>
                                <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                            </div>
                            <button
                                onClick={() => setNotifPrefs(p => ({ ...p, [item.key]: !p[item.key] }))}
                                className={`w-11 h-6 rounded-full transition-all relative flex-shrink-0 ${notifPrefs[item.key] ? 'bg-gov-blue' : 'bg-gray-300'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${notifPrefs[item.key] ? 'left-6' : 'left-1'}`}></div>
                            </button>
                        </div>
                    ))}
                </div>
                <div className="mt-4 flex justify-end">
                    <button onClick={() => handleSave('Notification')} className="gov-btn px-5 py-2 text-sm">
                        <i className="ri-save-line mr-1"></i> Save Preferences
                    </button>
                </div>
            </div>

            {/* Report Schedule */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-green-50 rounded-lg flex items-center justify-center text-gov-green">
                        <i className="ri-calendar-schedule-fill text-xl"></i>
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900">Report Schedule</h2>
                        <p className="text-xs text-gray-500">Configure automated report generation frequency</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        { label: 'Daily Situation Report', key: 'daily' as const },
                        { label: 'Weekly Epidemiological Summary', key: 'weekly' as const },
                        { label: 'Monthly Comprehensive Review', key: 'monthly' as const },
                    ].map(item => (
                        <div key={item.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                            <p className="text-sm font-semibold text-gray-700">{item.label}</p>
                            <button
                                onClick={() => setReportSchedule(p => ({ ...p, [item.key]: !p[item.key] }))}
                                className={`w-11 h-6 rounded-full transition-all relative flex-shrink-0 ${reportSchedule[item.key] ? 'bg-gov-green' : 'bg-gray-300'}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all ${reportSchedule[item.key] ? 'left-6' : 'left-1'}`}></div>
                            </button>
                        </div>
                    ))}
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                        <p className="text-sm font-semibold text-gray-700">Generation Time</p>
                        <input type="time" className="gov-input !py-1 !w-auto" value={reportSchedule.time} onChange={e => setReportSchedule(p => ({ ...p, time: e.target.value }))} />
                    </div>
                </div>
                <div className="mt-4 flex justify-end">
                    <button onClick={() => handleSave('Report Schedule')} className="gov-btn px-5 py-2 text-sm">
                        <i className="ri-save-line mr-1"></i> Save Schedule
                    </button>
                </div>
            </div>

            {/* Alert Thresholds */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center text-amber-500">
                        <i className="ri-alert-fill text-xl"></i>
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900">Alert Thresholds</h2>
                        <p className="text-xs text-gray-500">Set the trigger values for automated alerts</p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Risk Score Trigger (%)</label>
                        <input type="number" min={0} max={100} className="gov-input" value={alertThresholds.riskScore}
                            onChange={e => setAlertThresholds(p => ({ ...p, riskScore: Number(e.target.value) }))} />
                        <p className="text-[10px] text-gray-400 mt-1">Alert when village risk score exceeds this value</p>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Water Turbidity (NTU)</label>
                        <input type="number" min={0} className="gov-input" value={alertThresholds.waterTurbidity}
                            onChange={e => setAlertThresholds(p => ({ ...p, waterTurbidity: Number(e.target.value) }))} />
                        <p className="text-[10px] text-gray-400 mt-1">Alert when NTU reading exceeds this value</p>
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Case Spike Threshold (%)</label>
                        <input type="number" min={0} className="gov-input" value={alertThresholds.caseSpike}
                            onChange={e => setAlertThresholds(p => ({ ...p, caseSpike: Number(e.target.value) }))} />
                        <p className="text-[10px] text-gray-400 mt-1">Alert when new cases spike by this percentage</p>
                    </div>
                </div>
                <div className="mt-4 flex justify-end">
                    <button onClick={() => handleSave('Alert Thresholds')} className="gov-btn px-5 py-2 text-sm">
                        <i className="ri-save-line mr-1"></i> Save Thresholds
                    </button>
                </div>
            </div>

            {/* Integration Keys */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 bg-slate-50 rounded-lg flex items-center justify-center text-slate-500">
                        <i className="ri-terminal-box-fill text-xl"></i>
                    </div>
                    <div>
                        <h2 className="font-bold text-gray-900">Integration Keys</h2>
                        <p className="text-xs text-gray-500">Manage external system connections and API endpoints</p>
                    </div>
                </div>
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">SMS Gateway Endpoint</label>
                        <input type="text" className="gov-input" value={integrations.smsGateway}
                            onChange={e => setIntegrations(p => ({ ...p, smsGateway: e.target.value }))} />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Webhook URL</label>
                        <input type="text" className="gov-input" value={integrations.webhookUrl}
                            onChange={e => setIntegrations(p => ({ ...p, webhookUrl: e.target.value }))} />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">API Key</label>
                        <div className="flex gap-2">
                            <input type="password" className="gov-input flex-1" value={integrations.apiKey}
                                onChange={e => setIntegrations(p => ({ ...p, apiKey: e.target.value }))} />
                            <button className="gov-btn-secondary px-4 py-2 text-sm whitespace-nowrap">Regenerate</button>
                        </div>
                    </div>
                </div>
                <div className="mt-4 flex justify-end">
                    <button onClick={() => handleSave('Integration')} className="gov-btn px-5 py-2 text-sm">
                        <i className="ri-save-line mr-1"></i> Save Integrations
                    </button>
                </div>
            </div>
        </div>
    );
}
