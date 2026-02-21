// Access Control & Permission Matrix
import React, { useState } from 'react';
import { mockRoles, mockPermissions } from '../../mocks/admin-mock-data';

export default function AccessControl() {
    const [selectedRole, setSelectedRole] = useState(mockRoles[0].id);
    const [searchQuery, setSearchQuery] = useState('');

    const activeRole = mockRoles.find(r => r.id === selectedRole);

    const togglePermission = (permId: string) => {
        // This would be an API call in a real app
        console.log(`Toggling permission ${permId} for role ${selectedRole}`);
    };

    const categories = Array.from(new Set(mockPermissions.map(p => p.category)));

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Access Control Matrix</h2>
                    <p className="text-sm text-slate-500 font-medium">Configure centralized role-based access policies</p>
                </div>
                <div className="flex items-center space-x-3">
                    <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-50 transition-all shadow-sm">
                        <i className="ri-history-line mr-2"></i> Audit Changes
                    </button>
                    <button className="px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 transition-all flex items-center space-x-2">
                        <i className="ri-shield-user-line"></i>
                        <span>Create New Role</span>
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Roles Sidebar */}
                <div className="lg:w-72 flex-shrink-0 space-y-4">
                    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 px-2">System Roles</h3>
                        <div className="space-y-1">
                            {mockRoles.map(role => (
                                <button
                                    key={role.id}
                                    onClick={() => setSelectedRole(role.id)}
                                    className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-bold transition-all relative
                                        ${selectedRole === role.id
                                            ? 'bg-slate-900 text-white shadow-lg shadow-slate-200'
                                            : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
                                >
                                    <div className={`w-2 h-2 rounded-full mr-3 ${selectedRole === role.id ? 'bg-teal-400' : 'bg-slate-300'}`}></div>
                                    {role.displayName}
                                    <span className="ml-auto text-[10px] opacity-60 bg-white/10 px-2 py-0.5 rounded">{role.userCount}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                        <div className="flex items-start gap-3">
                            <i className="ri-alert-line text-amber-500 text-xl font-normal"></i>
                            <div>
                                <h4 className="font-bold text-amber-900 text-xs mb-1">Security Warning</h4>
                                <p className="text-[10px] text-amber-700 leading-relaxed">
                                    Modifying "Super Administrator" permissions may lock you out of the system. Proceed with caution.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Permission Matrix */}
                <div className="flex-1 bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                    <div className="flex items-center justify-between mb-6 pb-6 border-b border-slate-50">
                        <div>
                            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                                <i className="ri-shield-check-fill text-teal-500"></i>
                                {activeRole?.displayName}
                                <span className="text-xs font-normal text-slate-400 bg-slate-50 px-2 py-1 rounded ml-2">ID: {activeRole?.name}</span>
                            </h3>
                            <p className="text-xs text-slate-500 mt-1">Configuring permissions for {activeRole?.userCount} active users</p>
                        </div>
                        <div className="relative">
                            <i className="ri-search-line absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                            <input
                                type="text"
                                placeholder="Filter permissions..."
                                className="pl-9 pr-4 py-2 bg-slate-50 border-none rounded-lg text-xs font-bold focus:ring-2 focus:ring-slate-200"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                        {categories.map(category => {
                            const categoryPerms = mockPermissions.filter(p =>
                                p.category === category &&
                                (p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    p.description.toLowerCase().includes(searchQuery.toLowerCase()))
                            );

                            if (categoryPerms.length === 0) return null;

                            return (
                                <div key={category}>
                                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                        <i className="ri-checkbox-circle-line"></i> {category}
                                    </h4>
                                    <div className="space-y-3">
                                        {categoryPerms.map(perm => {
                                            const isEnabled = activeRole?.permissions.includes(perm.id);
                                            return (
                                                <div key={perm.id} className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group cursor-pointer" onClick={() => togglePermission(perm.id)}>
                                                    <div className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center transition-all
                                                        ${isEnabled ? 'bg-teal-500 border-teal-500 text-white' : 'bg-white border-slate-300 text-transparent group-hover:border-teal-400'}`}>
                                                        <i className="ri-check-line text-sm font-bold"></i>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-bold text-slate-700 group-hover:text-slate-900 transition-colors">{perm.name}</p>
                                                        <p className="text-xs text-slate-400 group-hover:text-slate-500 transition-colors">{perm.description}</p>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
