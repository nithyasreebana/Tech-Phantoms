import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCommunication } from '../../context/CommunicationContext';

interface AshaLayoutProps {
    children: React.ReactNode;
    title: string;
    showBack?: boolean;
    backPath?: string;
    actions?: React.ReactNode;
}

export default function AshaLayout({ children, title, showBack = false, backPath = '/asha/dashboard', actions }: AshaLayoutProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const { unreadCount } = useCommunication();

    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [isOnline, setIsOnline] = useState(navigator.onLine);

    useEffect(() => {
        const handleStatusChange = () => setIsOnline(navigator.onLine);
        window.addEventListener('online', handleStatusChange);
        window.addEventListener('offline', handleStatusChange);
        return () => {
            window.removeEventListener('online', handleStatusChange);
            window.removeEventListener('offline', handleStatusChange);
        };
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    };

    const navItems = [
        { label: 'Dashboard Home', icon: 'ri-dashboard-line', path: '/asha/dashboard' },
        { label: 'Symptom Report', icon: 'ri-add-circle-line', path: '/asha/new-case' },
        { label: 'Water Report', icon: 'ri-drop-line', path: '/asha/water-monitoring' },
        { label: 'My Submissions', icon: 'ri-file-list-3-line', path: '/asha/reports' },
        { label: 'Household Visits', icon: 'ri-home-smile-line', path: '/asha/visits' },
        { label: 'Official Directives', icon: 'ri-stethoscope-line', path: '/asha/doctor-advisories', badge: unreadCount },
        { label: 'Health Camps', icon: 'ri-first-aid-kit-line', path: '/asha/health-camps' },
        { label: 'Community Broadcast', icon: 'ri-broadcast-line', path: '/asha/broadcast' },
        { label: 'Weekly Summary', icon: 'ri-file-chart-line', path: '/asha/weekly-report' },
        { label: 'Escalate Case', icon: 'ri-alarm-warning-fill', path: '/asha/escalate' },
    ];

    const SidebarContent = () => (
        <div className="flex flex-col h-full bg-gov-blue-900 border-r border-black/20 shadow-xl">
            {/* Sidebar Header */}
            <div className="p-5 border-b border-white/5">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white/10 rounded flex items-center justify-center border border-white/20">
                            <i className="ri-shield-user-fill text-xl text-white"></i>
                        </div>
                        <div>
                            <h2 className="font-black text-xs text-white uppercase tracking-widest leading-none">ASHA Worker</h2>
                            <p className="text-[9px] text-gov-saffron font-bold uppercase tracking-widest mt-1.5">{user?.profile?.phc || 'PHC North'}</p>
                        </div>
                    </div>
                    <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-1 hover:bg-white/10 rounded text-white/50">
                        <i className="ri-close-line text-xl"></i>
                    </button>
                </div>
            </div>

            {/* Worker Info Chip */}
            <div className="px-5 py-4 bg-black/20 border-b border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gov-blue-light rounded border border-white/10 flex items-center justify-center text-white font-black text-xs">
                        {user?.profile?.fullName?.charAt(0) || 'A'}
                    </div>
                    <div className="min-w-0">
                        <p className="text-[11px] font-black text-white/90 uppercase tracking-wider truncate">{user?.profile?.fullName || 'ASHA Worker'}</p>
                        <p className="text-[10px] text-white/40 font-bold uppercase tracking-tight truncate">{user?.profile?.village || 'Village'}</p>
                    </div>
                    <div className="ml-auto">
                        <span className={`flex h-2 w-2 rounded-full ${isOnline ? 'bg-gov-green shadow-[0_0_8px_rgba(19,136,8,0.5)]' : 'bg-gov-red animate-pulse'}`}></span>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto py-6">
                <h4 className="px-6 mb-3 text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Service Portal</h4>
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
                        <span className={`text-[11px] uppercase tracking-widest flex-1 ${location.pathname === item.path ? 'font-black' : 'font-bold'
                            }`}>{item.label}</span>
                        {item.badge !== undefined && item.badge > 0 && (
                            <span className="bg-gov-red text-white text-[8px] font-black px-1.5 py-0.5 rounded-full animate-pulse">
                                {item.badge}
                            </span>
                        )}
                    </button>
                ))}

                <div className="px-6 mt-8 mb-3">
                    <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em]">Resources</h4>
                </div>
                <button
                    onClick={() => navigate('/asha/help')}
                    className="w-full flex items-center gap-4 px-6 py-3 text-white/60 hover:text-white hover:bg-white/5 transition-all"
                >
                    <i className="ri-question-fill text-lg group-hover:text-gov-saffron"></i>
                    <span className="text-[11px] uppercase tracking-widest font-bold">Help & Training</span>
                </button>
            </div>

            {/* Bottom Status Panel */}
            <div className="p-4 bg-black/30 border-t border-white/5">
                <button
                    onClick={handleLogout}
                    className="w-full py-2.5 bg-gov-red/10 text-gov-red rounded-[2px] font-black text-[10px] uppercase tracking-widest hover:bg-gov-red/20 transition-all flex items-center justify-center gap-2 border border-gov-red/20 shadow-sm"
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
                    {/* Sidebar toggle / Back button */}
                    {showBack ? (
                        <button
                            onClick={() => navigate(backPath)}
                            className="p-1.5 hover:bg-white/10 rounded transition-all active:scale-95"
                            title="Go Back"
                        >
                            <i className="ri-arrow-left-line text-xl"></i>
                        </button>
                    ) : (
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="md:hidden p-1.5 hover:bg-white/10 rounded transition-all active:scale-95"
                        >
                            <i className="ri-menu-line text-xl"></i>
                        </button>
                    )}

                    <div className="flex items-center gap-3 border-l border-white/15 pl-4">
                        <div className="w-8 h-8 bg-white/10 rounded p-1 border border-white/20">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="w-full h-full object-contain invert" />
                        </div>
                        <div>
                            <h1 className="font-black text-xs md:text-sm tracking-widest uppercase leading-none text-white m-0">
                                ASHA Portal • {title}
                            </h1>
                            <div className="flex items-center gap-1.5 mt-1">
                                <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-gov-green' : 'bg-gov-red animate-pulse'}`}></span>
                                <p className="text-[9px] text-gov-saffron font-black uppercase tracking-[0.15em]">
                                    {user?.profile?.village || 'Village Agent'} • {isOnline ? 'Active Connection' : 'Offline Access Only'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Notifications */}
                    <button
                        onClick={() => setIsNotificationsOpen(true)}
                        className="relative p-2 hover:bg-white/10 rounded-full transition-all text-white/80 hover:text-white"
                    >
                        <i className="ri-notification-3-fill text-lg"></i>
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-gov-red text-[8px] font-black rounded-full flex items-center justify-center border-2 border-gov-blue animate-pulse">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {/* Profile & Logout Group */}
                    <div className="relative flex items-center gap-3 pl-3 border-l border-white/15">
                        <button
                            onClick={() => setIsProfileOpen(!isProfileOpen)}
                            className="flex items-center gap-2 hover:opacity-90 transition-opacity"
                        >
                            <div className="text-right hidden sm:block">
                                <p className="text-xs font-black text-white uppercase tracking-wider">{user?.profile?.fullName || 'ASHA Official'}</p>
                                <p className="text-[9px] text-blue-200 font-bold uppercase tracking-widest opacity-80 leading-none">Health Worker</p>
                            </div>
                            <div className="w-8 h-8 bg-gov-blue-light rounded border border-white/20 flex items-center justify-center text-white font-black text-xs shadow-inner">
                                {user?.profile?.fullName?.charAt(0) || 'A'}
                            </div>
                        </button>

                        <button
                            onClick={handleLogout}
                            className="p-1.5 hover:bg-gov-red/20 text-blue-200 hover:text-gov-red rounded transition-all"
                            title="Sign Out"
                        >
                            <i className="ri-logout-box-r-line text-lg"></i>
                        </button>

                        {isProfileOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)}></div>
                                <div className="absolute right-0 top-11 w-56 bg-white shadow-2xl border border-gov-gray-200 z-50 animate-fadeIn rounded-[2px] overflow-hidden">
                                    <div className="px-4 py-3 bg-gov-gray-50 border-b border-gov-gray-200">
                                        <p className="text-[10px] font-black text-gov-gray-400 uppercase tracking-widest mb-0.5">Account ID</p>
                                        <p className="text-[11px] font-black text-gov-blue truncate">{user?.id || 'OFFICIAL-ROOT'}</p>
                                    </div>
                                    <button
                                        onClick={() => { navigate('/asha/profile'); setIsProfileOpen(false); }}
                                        className="w-full text-left px-4 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-gov-blue-50 transition-colors flex items-center gap-3 text-gov-gray-700"
                                    >
                                        <i className="ri-user-settings-fill text-lg text-gov-blue"></i>
                                        <span>Personal Files</span>
                                    </button>
                                    <button
                                        onClick={() => { navigate('/asha/offline'); setIsProfileOpen(false); }}
                                        className="w-full text-left px-4 py-3 text-[11px] font-bold uppercase tracking-widest hover:bg-gov-blue-50 transition-colors flex items-center gap-3 text-gov-gray-700"
                                    >
                                        <i className={`ri-${isOnline ? 'wifi' : 'wifi-off'}-fill ${isOnline ? 'text-gov-green' : 'text-gov-red'} text-lg`}></i>
                                        <span>{isOnline ? 'Synchronized' : 'Offline Mode'}</span>
                                    </button>
                                    <div className="border-t border-gov-gray-100"></div>
                                    <button
                                        onClick={handleLogout}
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
                {/* Desktop Sidebar */}
                <aside className="hidden md:flex md:w-64 flex-col flex-shrink-0 animate-slideInLeft">
                    <SidebarContent />
                </aside>

                {/* Mobile Sidebar Drawer */}
                {isSidebarOpen && (
                    <div className="fixed inset-0 z-[100] flex md:hidden">
                        <div className="fixed inset-0 bg-gov-blue-900/60 backdrop-blur-sm" onClick={() => setIsSidebarOpen(false)}></div>
                        <div className="relative w-72 bg-white h-full shadow-2xl flex flex-col animate-slideInLeft">
                            <SidebarContent />
                        </div>
                    </div>
                )}

                {/* Main Content Area */}
                <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-gov-blue-50/50">
                    {/* Sub-action bar */}
                    {actions && (
                        <div className="bg-white border-b border-gov-gray-200 px-4 md:px-8 py-3 sticky top-14 z-30 flex items-center gap-4 overflow-x-auto shadow-sm animate-fadeIn">
                            {actions}
                        </div>
                    )}

                    {/* Notifications Panel */}
                    {isNotificationsOpen && (
                        <div className="fixed inset-0 z-[110] flex justify-end">
                            <div className="fixed inset-0 bg-gov-blue-900/40 backdrop-blur-sm" onClick={() => setIsNotificationsOpen(false)}></div>
                            <div className="relative w-80 sm:w-96 bg-white h-full shadow-2xl flex flex-col animate-slideInRightThin">
                                <div className="p-5 border-b border-gov-gray-200 flex items-center justify-between bg-gov-gray-50">
                                    <h2 className="text-[12px] font-black text-gov-blue uppercase tracking-[0.2em]">Operational Alerts</h2>
                                    <button
                                        onClick={() => setIsNotificationsOpen(false)}
                                        className="p-2 hover:bg-gov-gray-200 rounded-full transition-all text-gov-gray-500"
                                    >
                                        <i className="ri-close-line text-xl"></i>
                                    </button>
                                </div>
                                <div className="flex-1 overflow-y-auto p-5 space-y-4">
                                    {[1, 2, 3].map((_, i) => (
                                        <div key={i} className="p-4 bg-white border border-gov-gray-200 shadow-sm relative overflow-hidden rounded-[2px] hover:border-gov-blue/30 transition-all cursor-pointer group">
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gov-blue opacity-20"></div>
                                            <div className="flex items-start justify-between mb-2">
                                                <span className="px-2 py-0.5 bg-gov-blue-50 text-gov-blue text-[9px] font-black uppercase tracking-widest border border-gov-blue/10">Priority Advisory</span>
                                                <span className="text-[10px] font-bold text-gov-gray-400">2m ago</span>
                                            </div>
                                            <p className="text-[12px] font-black text-gov-gray-800 mb-1 uppercase tracking-tight">Symptom Cluster Detected</p>
                                            <p className="text-[11px] text-gov-gray-500 font-medium leading-relaxed">High fever reports in Ward 4 exceed threshold. Verify and cross-check water sources immediately.</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="p-4 border-t border-gov-gray-100 text-center">
                                    <button className="text-[10px] font-black text-gov-blue uppercase tracking-widest hover:underline">View All Directives</button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Content Area + Footer */}
                    <div className="flex-1 overflow-y-auto">
                        <main className="p-4 md:p-8">
                            <div className="max-w-[1400px] mx-auto w-full min-h-full flex flex-col animate-fadeIn">
                                {children}
                            </div>
                        </main>

                        {/* ── Unified Government Footer ── */}
                        <footer className="bg-gov-blue text-white/50 py-8 px-6 text-center text-[10px] border-t-4 border-gov-saffron mt-auto uppercase tracking-[0.15em] font-bold">
                            <p className="text-white text-xs mb-2 tracking-widest font-black">
                                Smart Health Surveillance & Early Warning System
                            </p>
                            <p className="mb-1">
                                A Government of India Initiative | Ministry of Health & Family Welfare
                            </p>
                            <p className="opacity-60">
                                v1.0.0 Stable &nbsp;•&nbsp; © {new Date().getFullYear()} &nbsp;•&nbsp; Primary Health Network Portal
                            </p>
                        </footer>
                    </div>
                </div>
            </div>
        </div>
    );
}
