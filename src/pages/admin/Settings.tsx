import React, { useState } from 'react';
import { useToast } from '../../utils/useToast';
import ToastContainer from '../../components/feature/ToastContainer';

const SETTING_SECTIONS = [
    { title: 'Platform Branding', icon: 'ri-palette-fill', desc: 'Logo, theme colors, and portal naming', color: 'text-purple-500 bg-purple-50' },
    { title: 'Authentication & SSO', icon: 'ri-shield-user-fill', desc: 'OAuth, session length, and login policies', color: 'text-blue-500 bg-blue-50' },
    { title: 'Notification Gateways', icon: 'ri-broadcast-fill', desc: 'SMS service provider and email smtp config', color: 'text-green-500 bg-green-50' },
    { title: 'Regional Localization', icon: 'ri-translate-2', desc: 'Manage 12+ supported regional languages', color: 'text-amber-500 bg-amber-50' },
    { title: 'Feature Flag Control', icon: 'ri-toggle-fill', desc: 'Toggle AI modules and map layers globally', color: 'text-gov-blue bg-blue-50' },
    { title: 'API & Webhooks', icon: 'ri-terminal-box-fill', desc: 'Manage system integration points', color: 'text-slate-500 bg-slate-50' },
];

const INITIAL_FLAGS = [
    { label: 'Satellite Real-time Layers', active: true },
    { label: 'Predictive Outbreak AI', active: true },
    { label: 'Multilingual SMS Alerts', active: true },
    { label: 'Offline Data Sync', active: false },
    { label: 'Public Awareness Portal', active: true },
    { label: 'Global Search (Cross-District)', active: false },
];

export default function GlobalSettings() {
    const { toasts, dismiss, success, info, warning } = useToast();
    const [flags, setFlags] = useState(INITIAL_FLAGS);
    const [showFactoryConfirm, setShowFactoryConfirm] = useState(false);

    const toggleFlag = (idx: number) => {
        setFlags(prev => {
            const updated = [...prev];
            updated[idx] = { ...updated[idx], active: !updated[idx].active };
            const newState = updated[idx].active ? 'enabled' : 'disabled';
            info(`"${updated[idx].label}" has been ${newState}.`);
            return updated;
        });
    };

    const handleSectionClick = (title: string) => {
        info(`Opening ${title} configuration panel...`);
        setTimeout(() => warning(`${title} settings are available in the full admin console. Contact your system integrator.`), 1500);
    };

    const handleFactoryReset = () => {
        setShowFactoryConfirm(false);
        setFlags(INITIAL_FLAGS.map(f => ({ ...f })));
        success('System defaults restored. All feature flags reset to factory configuration.');
    };

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ToastContainer toasts={toasts} dismiss={dismiss} />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Global System Settings</h2>
                    <p className="text-sm text-slate-500 font-medium">Core platform configuration and system-wide default overrides</p>
                </div>
                <div className="flex items-center space-x-3 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest border border-emerald-100 shadow-sm animate-pulse">
                    <i className="ri-checkbox-circle-fill"></i> System Synchronized
                </div>
            </div>

            {/* Setting Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {SETTING_SECTIONS.map((s, i) => (
                    <button
                        key={i}
                        onClick={() => handleSectionClick(s.title)}
                        className="group bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer text-left w-full"
                    >
                        <div className={`w-12 h-12 ${s.color} group-hover:bg-gov-blue group-hover:text-white rounded-2xl flex items-center justify-center mb-5 transition-all shadow-inner group-hover:shadow-lg group-hover:shadow-gov-blue/30`}>
                            <i className={`${s.icon} text-2xl`}></i>
                        </div>
                        <h3 className="font-bold text-slate-900 mb-1">{s.title}</h3>
                        <p className="text-[11px] text-slate-500 font-medium leading-relaxed uppercase tracking-tighter opacity-70 mb-4">{s.desc}</p>
                        <div className="flex items-center text-gov-blue font-bold text-[10px] uppercase opacity-0 group-hover:opacity-100 transition-all translate-x-1 group-hover:translate-x-0">
                            Configure Module <i className="ri-arrow-right-s-line ml-1"></i>
                        </div>
                    </button>
                ))}
            </div>

            {/* Feature Flag / Rapid Toggles */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-50 bg-slate-50/30">
                    <h3 className="font-bold text-slate-900">Rapid Toggle Workspace</h3>
                    <p className="text-xs text-slate-400 mt-1">Instant platform-wide feature enabling/disabling — changes take effect immediately</p>
                </div>
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {flags.map((f, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-50/50 rounded-2xl border border-slate-100">
                            <div>
                                <p className="text-xs font-bold text-slate-700">{f.label}</p>
                                <p className={`text-[10px] mt-0.5 font-semibold ${f.active ? 'text-emerald-500' : 'text-slate-400'}`}>
                                    {f.active ? 'Enabled' : 'Disabled'}
                                </p>
                            </div>
                            <button
                                onClick={() => toggleFlag(i)}
                                className={`w-12 h-6 rounded-full transition-all relative flex-shrink-0 ${f.active ? 'bg-gov-blue shadow-sm shadow-gov-blue/20' : 'bg-slate-200'}`}
                                aria-label={`Toggle ${f.label}`}
                            >
                                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-sm ${f.active ? 'left-7' : 'left-1'}`}></div>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Danger Zone */}
            <div className="mt-4 p-8 bg-red-50 rounded-3xl border border-red-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h4 className="text-sm font-black text-red-800 uppercase tracking-widest mb-1 flex items-center">
                        <i className="ri-alert-fill mr-2"></i> Absolute Root Governance
                    </h4>
                    <p className="text-xs text-red-700 font-medium italic">Changes here can lead to platform-wide downtime. Every update is tracked by the Global Audit Guard.</p>
                </div>
                <button
                    onClick={() => setShowFactoryConfirm(true)}
                    className="px-6 py-3 bg-red-600 text-white font-bold rounded-xl text-xs shadow-lg hover:shadow-red-200 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                    FACTORY RESET DEFAULTS
                </button>
            </div>

            {/* Factory Reset Confirm Dialog */}
            {showFactoryConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 animate-fadeIn">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm mx-4 p-6 text-center">
                        <div className="w-16 h-16 bg-red-50 border-2 border-red-200 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-alert-fill text-3xl text-red-500"></i>
                        </div>
                        <h3 className="text-lg font-black text-slate-900 mb-2">Confirm Factory Reset</h3>
                        <p className="text-sm text-slate-500 mb-2">This will reset ALL system settings and feature flags to their default values.</p>
                        <p className="text-xs text-red-600 font-semibold bg-red-50 p-2 rounded-lg mb-6">This action is irreversible and will be logged in the audit trail.</p>
                        <div className="flex gap-3 justify-center">
                            <button onClick={() => setShowFactoryConfirm(false)} className="gov-btn-secondary px-5 py-2 text-sm">Cancel</button>
                            <button onClick={handleFactoryReset} className="px-5 py-2 bg-red-600 text-white font-bold rounded-lg text-sm hover:bg-red-700 transition-colors">
                                Yes, Reset All
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
