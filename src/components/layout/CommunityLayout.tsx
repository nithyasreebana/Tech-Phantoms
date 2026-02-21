import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface CommunityLayoutProps {
    children: React.ReactNode;
}

export default function CommunityLayout({ children }: CommunityLayoutProps) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const navItems = [
        { icon: 'ri-dashboard-line', label: 'Dashboard Home', path: '/community/dashboard' },
        { icon: 'ri-capsule-line', label: 'Report Symptoms', path: '/report-symptoms' },
        { icon: 'ri-drop-line', label: 'Water Report', path: '/water-report' },
        { icon: 'ri-file-list-3-line', label: 'My Submissions', path: '/community/submissions' },
        { icon: 'ri-alarm-warning-line', label: 'Community Alerts', path: '/community/alerts' },
        { icon: 'ri-first-aid-kit-line', label: 'Emergency Help', path: '/community/emergency-help' },
    ];

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-gov-blue-900 border-r border-black/20 shadow-xl">
            {/* Sidebar Header */}
            <div className="p-5 border-b border-white/5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center border border-white/20">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="w-6 h-6 invert" />
                        </div>
                        <div>
                            <h2 className="font-black text-xs text-white uppercase tracking-widest leading-none">Citizens Portal</h2>
                            <p className="text-[9px] text-gov-saffron font-bold uppercase tracking-widest mt-1.5">Public Registry</p>
                        </div>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1 hover:bg-white/10 rounded text-white/50">
                        <i className="ri-close-line text-xl"></i>
                    </button>
                </div>
            </div>

            {/* Profile Info Chip */}
            <div className="px-5 py-4 bg-black/20 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gov-blue-light rounded border border-white/10 flex items-center justify-center text-white font-black text-xs">
                        {user?.profile?.fullName?.charAt(0) || 'U'}
                    </div>
                    <div className="min-w-0">
                        <p className="text-[11px] font-black text-white/90 uppercase tracking-wider truncate">{user?.profile?.fullName || 'Community Member'}</p>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-tight truncate">{user?.profile?.village || 'Village'}</p>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto py-6">
                <h4 className="px-6 mb-3 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Public Services</h4>
                {navItems.map((item) => (
                    <button
                        key={item.path}
                        onClick={() => { navigate(item.path); setIsSidebarOpen(false); }}
                        className={`w-full flex items-center gap-4 px-6 py-3 transition-all relative group ${location.pathname === item.path
                            ? 'bg-white/5 text-white'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {/* Active Indicator Line */}
                        {location.pathname === item.path && (
                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gov-saffron shadow-[0_0_8px_rgba(255,153,51,0.5)]"></div>
                        )}

                        <i className={`${item.icon} text-lg ${location.pathname === item.path ? 'text-gov-saffron' : 'group-hover:text-gov-saffron transition-colors'
                            }`}></i>
                        <span className={`text-[11px] uppercase tracking-widest ${location.pathname === item.path ? 'font-black' : 'font-bold'
                            }`}>{item.label}</span>
                    </button>
                ))}
            </nav>

            {/* Emergency & Helpline Panel */}
            <div className="p-5 border-t border-white/5 bg-black/30">
                <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-3">Citizens Helpline</h4>
                <div className="space-y-2">
                    <div className="flex items-center justify-between px-3 py-2 bg-gov-red/10 border border-gov-red/20 rounded-[2px] cursor-pointer hover:bg-gov-red/20 transition-all">
                        <span className="text-[10px] font-black text-gov-red uppercase tracking-widest">Ambulance</span>
                        <span className="text-[11px] font-black text-white tracking-widest">108</span>
                    </div>
                    <div className="flex items-center justify-between px-3 py-2 bg-gov-blue-light/10 border border-gov-blue-light/20 rounded-[2px] cursor-pointer hover:bg-gov-blue-light/20 transition-all">
                        <span className="text-[10px] font-black text-blue-200 uppercase tracking-widest">Health Info</span>
                        <span className="text-[11px] font-black text-white tracking-widest">104</span>
                    </div>
                </div>
            </div>

            {/* Termination Utility */}
            <div className="p-4 bg-black/40 border-t border-white/5">
                <button
                    onClick={() => { logout(); navigate('/login', { replace: true }); }}
                    className="w-full py-2.5 bg-gov-red/10 text-gov-red rounded-[2px] font-black text-[10px] uppercase tracking-widest hover:bg-gov-red/20 transition-all flex items-center justify-center gap-2 border border-gov-red/20"
                >
                    <i className="ri-logout-box-r-line"></i>
                    <span>Terminate Session</span>
                </button>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-gov-blue-50 flex flex-col font-sans text-gov-gray-900">
            {/* ── Unified Government Header ── */}
            <header className="bg-gov-blue text-white h-14 flex items-center justify-between px-4 md:px-6 z-50 sticky top-0 border-b border-gov-blue-dark shadow-md">
                <div className="flex items-center gap-4">
                    {/* Mobile toggle */}
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="lg:hidden p-1.5 hover:bg-white/10 rounded transition-all active:scale-95"
                    >
                        <i className="ri-menu-line text-xl"></i>
                    </button>

                    <div className="flex items-center gap-3 lg:border-l lg:border-white/15 lg:pl-4">
                        <div className="w-8 h-8 bg-white/10 rounded p-1 border border-white/20">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="w-full h-full object-contain invert" />
                        </div>
                        <div>
                            <h1 className="font-black text-xs md:text-sm tracking-widest uppercase leading-none text-white m-0">National Health Registry</h1>
                            <p className="text-[9px] text-gov-saffron font-black uppercase tracking-[0.15em] mt-1">Surveillance • Monitoring • Response</p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Status Connectivity */}
                    <div className="hidden md:flex items-center gap-3 px-4 py-1.5 bg-black/10 border border-white/5 rounded-full mr-2">
                        <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">Portal Status</span>
                        <div className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 bg-gov-green rounded-full shadow-[0_0_8px_rgba(19,136,8,0.3)]"></span>
                            <span className="text-[9px] font-black text-gov-green uppercase tracking-tighter">Operational</span>
                        </div>
                    </div>

                    {/* Alerts Entry */}
                    <button
                        onClick={() => navigate('/community/alerts')}
                        className="relative p-2 hover:bg-white/10 rounded-full transition-all text-white/80 hover:text-white"
                        title="View Alerts"
                    >
                        <i className="ri-notification-3-fill text-lg"></i>
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gov-saffron rounded-full border-2 border-gov-blue animate-pulse"></span>
                    </button>

                    {/* User Identity Group */}
                    <div className="relative flex items-center gap-3 pl-3 border-l border-white/15">
                        <div className="text-right hidden sm:block">
                            <p className="text-xs font-black text-white uppercase tracking-wider">{user?.profile?.fullName || 'Registry User'}</p>
                            <p className="text-[9px] text-blue-200 font-bold uppercase tracking-widest opacity-80 leading-none">{user?.profile?.village || 'Unknown Location'}</p>
                        </div>
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="w-8 h-8 bg-gov-blue-light rounded border border-white/20 flex items-center justify-center text-white font-black text-xs shadow-inner hover:bg-gov-blue-light/80 transition-colors"
                        >
                            {user?.profile?.fullName?.charAt(0) || 'U'}
                        </button>

                        <button
                            onClick={() => { logout(); navigate('/login', { replace: true }); }}
                            className="p-1.5 hover:bg-gov-red/20 text-blue-200 hover:text-gov-red rounded transition-all"
                            title="Sign Out"
                        >
                            <i className="ri-logout-box-r-line text-lg"></i>
                        </button>

                        {/* Profile Registry Dropdown */}
                        {isProfileOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                                <div className="absolute right-0 top-11 w-56 bg-white shadow-2xl border border-gov-gray-200 z-50 animate-fadeIn rounded-[2px] overflow-hidden">
                                    <div className="px-4 py-3 bg-gov-gray-50 border-b border-gov-gray-200">
                                        <p className="text-[10px] font-black text-gov-gray-400 uppercase tracking-widest mb-0.5">Citizens Registry</p>
                                        <p className="text-[11px] font-black text-gov-blue truncate">{user?.profile?.fullName || 'User Record'}</p>
                                    </div>
                                    <button
                                        onClick={() => { navigate('/community/dashboard'); setIsProfileOpen(false); }}
                                        className="w-full text-left px-4 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-gov-blue-50 transition-colors flex items-center gap-3 text-gov-gray-700"
                                    >
                                        <i className="ri-dashboard-fill text-lg text-gov-blue"></i>
                                        <span>Personal Dashboard</span>
                                    </button>
                                    <div className="border-t border-gov-gray-100"></div>
                                    <button
                                        onClick={() => { logout(); navigate('/login', { replace: true }); }}
                                        className="w-full text-left px-4 py-3 text-[11px] font-black uppercase tracking-widest text-gov-red hover:bg-gov-red/5 transition-colors flex items-center gap-3"
                                    >
                                        <i className="ri-close-circle-fill text-lg"></i>
                                        <span>Terminate Session</span>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Desktop Sidebar Panel */}
                <aside className="hidden lg:flex w-64 flex-col flex-shrink-0 animate-slideInLeft">
                    <SidebarContent />
                </aside>

                {/* Mobile Sidebar Navigation */}
                {isSidebarOpen && (
                    <div className="fixed inset-0 z-[100] flex lg:hidden">
                        <div className="fixed inset-0 bg-gov-blue-900/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                        <div className="relative w-72 bg-white h-full shadow-2xl flex flex-col animate-slideInLeft">
                            <SidebarContent />
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gov-blue-50/50">
                    <div className="flex-1 overflow-y-auto">
                        <div className="p-4 md:p-8">
                            <div className="max-w-[1400px] mx-auto w-full min-h-full flex flex-col animate-fadeIn">
                                {children}
                            </div>
                        </div>

                        {/* ── Unified Government Footer ── */}
                        <footer className="bg-gov-blue text-white/50 py-8 px-6 text-center text-[10px] border-t-4 border-gov-saffron mt-auto uppercase tracking-[0.15em] font-bold">
                            <p className="text-white text-xs mb-2 tracking-widest font-black">
                                Smart Health Surveillance & Early Warning System
                            </p>
                            <p className="mb-1">
                                A Government of India Initiative | Ministry of Health & Family Welfare
                            </p>
                            <p className="opacity-60">
                                v1.0.0 Stable &nbsp;•&nbsp; © {new Date().getFullYear()} &nbsp;•&nbsp; Public Services Portal
                            </p>
                        </footer>
                    </div>
                </main>
            </div>
        </div>
    );
}
