import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

interface StateLayoutProps {
    children: React.ReactNode;
}

export default function StateLayout({ children }: StateLayoutProps) {
    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    const navSections = [
        {
            title: 'State Oversight',
            items: [
                { label: 'State Dashboard', icon: 'ri-dashboard-3-fill', path: '/state/dashboard' },
                { label: 'Risk Intelligence', icon: 'ri-shield-flash-fill', path: '/state/risk-intelligence' },
                { label: 'Map View', icon: 'ri-map-2-fill', path: '/state/map' },
            ]
        },
        {
            title: 'Directives & Response',
            items: [
                { label: 'Advisory Generator', icon: 'ri-mail-send-fill', path: '/state/advisory-generator' },
                { label: 'Strategic Directives', icon: 'ri-megaphone-fill', path: '/state/directives' },
                { label: 'Health Camps', icon: 'ri-tent-fill', path: '/state/health-camps' },
            ]
        },
        {
            title: 'Performance & Data',
            items: [
                { label: 'District Performance', icon: 'ri-building-4-fill', path: '/state/district-performance' },
                { label: 'Compliance Tracker', icon: 'ri-checkbox-circle-fill', path: '/state/compliance' },
                { label: 'State Reports', icon: 'ri-file-chart-fill', path: '/state/reports' },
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
                                State Health Command • {user?.profile?.state || 'Telangana'}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    {/* Status Indicator */}
                    <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-[10px] font-black text-white uppercase tracking-widest text-opacity-80">System Live</span>
                    </div>

                    <button className="relative p-2 hover:bg-white/10 rounded-full transition-all text-white/80 hover:text-white">
                        <i className="ri-notification-3-fill text-lg"></i>
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gov-saffron rounded-full border-2 border-gov-blue"></span>
                    </button>

                    <div className="flex items-center gap-3 pl-3 border-l border-white/15">
                        <div className="text-right hidden md:block">
                            <p className="text-xs font-black text-white uppercase tracking-wider">{user?.profile?.fullName || 'State Official'}</p>
                            <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest opacity-80">Health Secretariat</p>
                        </div>
                        <div className="w-8 h-8 bg-gov-blue-light rounded border border-white/20 flex items-center justify-center text-white font-black text-xs">
                            {user?.profile?.fullName?.[0] || 'S'}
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
                        {navSections.map((section, idx) => (
                            <div key={idx} className="mb-6">
                                {isSidebarOpen && (
                                    <h4 className="px-5 text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-3">
                                        {section.title}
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

                    {/* Bottom Status Panel - Risk Index */}
                    <div className="p-4 bg-black/30 border-t border-white/5">
                        {isSidebarOpen ? (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <p className="text-[10px] font-black text-white/50 uppercase tracking-widest">State Risk Index</p>
                                    <span className="px-1.5 py-0.5 bg-gov-saffron text-gov-blue-900 text-[9px] font-black uppercase rounded-[2px]">Moderate</span>
                                </div>
                                <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                                    <div className="bg-gov-saffron h-full w-[65%] shadow-[0_0_8px_rgba(255,153,51,0.4)]"></div>
                                </div>
                                <div className="flex justify-between text-[9px] font-bold text-white/30 uppercase tracking-tight">
                                    <span>Safe</span>
                                    <span>Critical</span>
                                </div>
                            </div>
                        ) : (
                            <div className="flex justify-center py-1">
                                <div className="w-2 h-2 rounded-full bg-gov-saffron animate-pulse"></div>
                            </div>
                        )}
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
                            A Government of Telangana Initiative | Health Secretariat
                        </p>
                        <p className="opacity-60">
                            v1.0.0 Stable &nbsp;•&nbsp; © {new Date().getFullYear()} &nbsp;•&nbsp; Official Internal Portal
                        </p>
                    </footer>
                </div>
            </div>
        </div>
    );
}
