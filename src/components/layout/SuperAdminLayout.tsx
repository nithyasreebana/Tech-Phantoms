import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCommunication } from '../../context/CommunicationContext';

interface SuperAdminLayoutProps {
    children: React.ReactNode;
}

export default function SuperAdminLayout({ children }: SuperAdminLayoutProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const { unreadCount } = useCommunication();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const navItems = [
        {
            category: 'Core Operations',
            items: [
                { label: 'Command Center', icon: 'ri-dashboard-3-fill', path: '/admin/dashboard' },
                { label: 'Reports & Analytics', icon: 'ri-file-chart-fill', path: '/admin/reports' },
                { label: 'Announcements', icon: 'ri-broadcast-fill', path: '/admin/announcements' },
            ]
        },
        {
            category: 'User & Entities',
            items: [
                { label: 'User Management', icon: 'ri-group-fill', path: '/admin/users' },
                { label: 'Districts & Tenants', icon: 'ri-building-4-fill', path: '/admin/districts' },
                { label: 'PHC Facilities', icon: 'ri-hospital-fill', path: '/admin/phcs' },
            ]
        },
        {
            category: 'System Governance',
            items: [
                { label: 'Access Control', icon: 'ri-shield-keyhole-fill', path: '/admin/access-control' },
                { label: 'Audit Logs', icon: 'ri-file-list-3-line', path: '/admin/logs' },
                { label: 'Security Center', icon: 'ri-shield-check-fill', path: '/admin/security' },
                { label: 'Global Settings', icon: 'ri-settings-4-fill', path: '/admin/settings' },
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gov-blue-50 flex flex-col font-sans text-gov-gray-900">
            {/* ── Unified Government Header ── */}
            <header className="bg-gov-blue text-white h-14 flex items-center justify-between px-4 md:px-6 z-50 sticky top-0 border-b border-gov-blue-dark shadow-md">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="p-1.5 hover:bg-white/10 rounded transition-all active:scale-95"
                    >
                        <i className={`ri-menu-${isSidebarOpen ? 'fold' : 'unfold'}-line text-xl`}></i>
                    </button>

                    <div className="flex items-center gap-3 border-l border-white/15 pl-4">
                        <div className="w-8 h-8 bg-white/10 rounded p-1 border border-white/20">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="w-full h-full object-contain invert" />
                        </div>
                        <div className="hidden sm:block">
                            <h1 className="font-black text-xs md:text-sm tracking-widest uppercase leading-none text-white m-0">
                                Waterborne Disease Early Detection & Alert System
                            </h1>
                            <p className="text-[9px] text-gov-saffron font-bold uppercase tracking-widest mt-1">
                                System Administration • Root Access Control
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* System Health Indicators */}
                    <div className="hidden lg:flex items-center gap-4 mr-4 bg-black/10 px-4 py-1.5 rounded-full border border-white/5">
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] font-black text-white/50 uppercase tracking-widest leading-none mb-1">Infrastructure</span>
                            <div className="flex items-center gap-1.5 text-gov-green">
                                <span className="w-1.5 h-1.5 bg-gov-green rounded-full animate-pulse shadow-[0_0_8px_rgba(19,136,8,0.5)]"></span>
                                <span className="text-[9px] font-black uppercase tracking-tighter">Operational</span>
                            </div>
                        </div>
                        <div className="h-6 w-px bg-white/10"></div>
                        <div className="flex flex-col items-end">
                            <span className="text-[8px] font-black text-white/50 uppercase tracking-widest leading-none mb-1">Server Load</span>
                            <span className="text-[9px] font-black text-gov-saffron tracking-tighter uppercase">12% / 1.2GB</span>
                        </div>
                    </div>

                    <button className="relative p-2 hover:bg-white/10 rounded-full transition-all text-white/80 hover:text-white">
                        <i className="ri-notification-3-fill text-lg"></i>
                        {unreadCount > 0 && (
                            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-gov-red text-[8px] font-black rounded-full flex items-center justify-center border-2 border-gov-blue animate-pulse">
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    <div className="flex items-center gap-3 pl-3 border-l border-white/15">
                        <div className="text-right hidden md:block">
                            <p className="text-xs font-black text-white uppercase tracking-wider">{user?.profile?.fullName || 'Administrator'}</p>
                            <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest opacity-80">Super Admin</p>
                        </div>
                        <div className="w-8 h-8 bg-gov-blue-light rounded border border-white/20 flex items-center justify-center text-white font-black text-xs">
                            {user?.profile?.fullName?.[0] || 'A'}
                        </div>
                        <button
                            onClick={logout}
                            className="p-1.5 hover:bg-gov-red/20 text-blue-200 hover:text-gov-red rounded transition-all"
                            title="Sign Out"
                        >
                            <i className="ri-logout-box-r-line text-lg"></i>
                        </button>
                    </div>
                </div>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* ── Professional Dark Sidebar ── */}
                <aside className={`${isSidebarOpen ? 'w-64' : 'w-16'} bg-gov-blue-900 border-r border-black/20 flex flex-col transition-all duration-300 ease-in-out z-40 shadow-xl`}>
                    <div className="flex-1 overflow-y-auto py-6">
                        {navItems.map((section, idx) => (
                            <div key={idx} className="mb-6">
                                {isSidebarOpen && (
                                    <h4 className="px-5 text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-3">
                                        {section.category}
                                    </h4>
                                )}
                                {section.items.map(item => (
                                    <button
                                        key={item.path}
                                        onClick={() => navigate(item.path)}
                                        className={`w-full flex items-center px-5 py-3 transition-all relative group ${location.pathname === item.path
                                            ? 'bg-white/5 text-white'
                                            : 'text-white/60 hover:text-white hover:bg-white/5'
                                            }`}
                                    >
                                        {/* Active Indicator Line */}
                                        {location.pathname === item.path && (
                                            <div className="absolute left-0 top-0 bottom-0 w-1 bg-gov-saffron shadow-[0_0_8px_rgba(255,153,51,0.5)]"></div>
                                        )}

                                        <i className={`${item.icon} text-lg ${isSidebarOpen ? 'mr-4' : 'mx-auto'
                                            } ${location.pathname === item.path ? 'text-gov-saffron' : 'group-hover:text-gov-saffron transition-colors'}`}></i>

                                        {isSidebarOpen && (
                                            <span className={`text-xs uppercase tracking-widest ${location.pathname === item.path ? 'font-black' : 'font-bold'
                                                }`}>
                                                {item.label}
                                            </span>
                                        )}
                                    </button>
                                ))}
                            </div>
                        ))}
                    </div>

                    {/* Bottom Status Panel */}
                    <div className="p-4 bg-black/20 border-t border-white/5">
                        <div className={`flex items-center ${isSidebarOpen ? 'gap-3' : 'justify-center'}`}>
                            <div className="w-8 h-8 rounded bg-gov-green/10 flex items-center justify-center text-gov-green shrink-0 border border-gov-green/20">
                                <i className="ri-shield-check-fill text-sm"></i>
                            </div>
                            {isSidebarOpen ? (
                                <div className="min-w-0">
                                    <p className="text-[10px] font-black text-white/80 uppercase tracking-widest">Master Control</p>
                                    <p className="text-[9px] text-white/40 font-bold uppercase tracking-tighter">v2.5.0-stable</p>
                                </div>
                            ) : (
                                <div className="w-2 h-2 rounded-full bg-gov-green animate-pulse"></div>
                            )}
                        </div>
                    </div>
                </aside>

                {/* Main Content Area */}
                <div className="flex-1 overflow-y-auto flex flex-col bg-gov-blue-50/50">
                    <main className="flex-1 p-4 md:p-8">
                        <div className="max-w-[1600px] mx-auto min-h-full animate-fadeIn">
                            {children}
                        </div>
                    </main>

                    {/* ── Unified Government Footer ── */}
                    <footer className="bg-gov-blue text-white/50 py-6 px-6 text-center text-[10px] border-t-4 border-gov-saffron mt-auto uppercase tracking-[0.15em] font-bold">
                        <p className="text-white text-xs mb-2 tracking-widest font-black">
                            Smart Health Surveillance & Early Warning System
                        </p>
                        <p className="mb-1">
                            A Government of India Initiative | Ministry of Health & Family Welfare
                        </p>
                        <p className="opacity-60">
                            v1.0.0 Stable &nbsp;•&nbsp; © {new Date().getFullYear()} &nbsp;•&nbsp; Administrative Root Access
                        </p>
                    </footer>
                </div>
            </div>
        </div>
    );
}
