import React, { useState } from 'react';
import { mockUsers } from '../../mocks/admin-mock-data';
import { useToast } from '../../utils/useToast';
import ToastContainer from '../../components/feature/ToastContainer';

type User = typeof mockUsers[0] & { status: string };

const USERS_PER_PAGE = 8;

const ROLES_LABELS: Record<string, string> = {
    SUPER_ADMIN: 'Super Admin',
    DISTRICT_ADMIN: 'District Admin',
    PHC_ADMIN: 'PHC Admin',
    ASHA_WORKER: 'ASHA Worker',
    COMMUNITY_MEMBER: 'Community',
};

interface ProvisionForm {
    name: string; email: string; role: string; district: string;
}

export default function UserManagement() {
    const { toasts, dismiss, success, info, warning } = useToast();
    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [currentPage, setCurrentPage] = useState(0);

    // Local mutable user list
    const [users, setUsers] = useState<User[]>(mockUsers.map(u => ({ ...u })));

    // Provision modal
    const [provisionOpen, setProvisionOpen] = useState(false);
    const [provision, setProvision] = useState<ProvisionForm>({ name: '', email: '', role: 'COMMUNITY_MEMBER', district: '' });

    // Edit modal
    const [editUser, setEditUser] = useState<User | null>(null);

    // Suspend confirm
    const [suspendUserId, setSuspendUserId] = useState<string | null>(null);

    // Permission matrix modal
    const [permMatrixOpen, setPermMatrixOpen] = useState(false);
    const [featureToggles, setFeatureToggles] = useState({
        'View Reports': ['SUPER_ADMIN', 'DISTRICT_ADMIN', 'PHC_ADMIN'],
        'Issue Advisories': ['SUPER_ADMIN', 'PHC_ADMIN'],
        'Manage Users': ['SUPER_ADMIN'],
        'Access Risk Map': ['SUPER_ADMIN', 'DISTRICT_ADMIN'],
        'Log Field Data': ['ASHA_WORKER'],
        'Submit Reports': ['COMMUNITY_MEMBER', 'ASHA_WORKER'],
    });

    const roles = ['ALL', 'SUPER_ADMIN', 'DISTRICT_ADMIN', 'PHC_ADMIN', 'ASHA_WORKER', 'COMMUNITY_MEMBER'];
    const allRoles = ['SUPER_ADMIN', 'DISTRICT_ADMIN', 'PHC_ADMIN', 'ASHA_WORKER', 'COMMUNITY_MEMBER'];

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === 'ALL' || user.role === roleFilter;
        const matchesStatus = statusFilter === 'ALL' || user.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
    });

    const pageCount = Math.ceil(filteredUsers.length / USERS_PER_PAGE);
    const pagedUsers = filteredUsers.slice(currentPage * USERS_PER_PAGE, (currentPage + 1) * USERS_PER_PAGE);

    const handleExportDirectory = () => {
        info('Exporting user directory as CSV...');
        setTimeout(() => success('user_directory_export.csv downloaded successfully.'), 2000);
    };

    const handleProvisionSubmit = () => {
        if (!provision.name || !provision.email) { warning('Name and Email are required.'); return; }
        const newUser: User = {
            id: `u_${Date.now()}`, fullName: provision.name, email: provision.email,
            role: provision.role as any, status: 'active', district: provision.district || undefined,
            mfaEnabled: false, lastLogin: new Date().toISOString(),
        };
        setUsers(prev => [newUser, ...prev]);
        setProvisionOpen(false);
        setProvision({ name: '', email: '', role: 'COMMUNITY_MEMBER', district: '' });
        success(`User "${provision.name}" provisioned successfully. Invite email sent.`);
    };

    const handleEditSubmit = () => {
        if (!editUser) return;
        setUsers(prev => prev.map(u => u.id === editUser.id ? editUser : u));
        setEditUser(null);
        success('User profile updated successfully.');
    };

    const handleResetPassword = (email: string) => {
        info(`Password reset link sent to ${email}`);
    };

    const handleSuspendConfirm = () => {
        if (!suspendUserId) return;
        setUsers(prev => prev.map(u => u.id === suspendUserId
            ? { ...u, status: u.status === 'active' ? 'suspended' : 'active' }
            : u
        ));
        const u = users.find(x => x.id === suspendUserId);
        const action = u?.status === 'active' ? 'suspended' : 'reactivated';
        setSuspendUserId(null);
        success(`Account ${action} successfully.`);
    };

    const handleUploadCSV = () => {
        const inp = document.createElement('input');
        inp.type = 'file';
        inp.accept = '.csv';
        inp.onchange = () => {
            const file = inp.files?.[0];
            if (file) {
                info(`Processing ${file.name}...`);
                setTimeout(() => success(`Batch import complete: ${Math.floor(Math.random() * 20) + 5} users provisioned.`), 2500);
            }
        };
        inp.click();
    };

    const togglePerm = (feature: string, role: string) => {
        setFeatureToggles(prev => {
            const current = prev[feature as keyof typeof prev] || [];
            const updated = current.includes(role)
                ? current.filter(r => r !== role)
                : [...current, role];
            return { ...prev, [feature]: updated };
        });
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ToastContainer toasts={toasts} dismiss={dismiss} />

            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">User Governance</h2>
                    <p className="text-sm text-slate-500 font-medium">Manage system-wide permissions and user lifecycles</p>
                </div>
                <div className="flex items-center space-x-3">
                    <button
                        onClick={handleExportDirectory}
                        className="px-4 py-2 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl text-xs hover:bg-slate-50 transition-all shadow-sm"
                    >
                        <i className="ri-file-download-line mr-2"></i>Export Directory
                    </button>
                    <button
                        onClick={() => setProvisionOpen(true)}
                        className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl text-xs shadow-lg shadow-slate-900/20 hover:bg-slate-800 transition-all flex items-center"
                    >
                        <i className="ri-user-add-line mr-2"></i>Provision User
                    </button>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center gap-4">
                <div className="flex-1 min-w-[300px] relative">
                    <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                    <input
                        type="text"
                        placeholder="Search by name, email or district ID..."
                        className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-slate-200 transition-all font-medium"
                        value={searchQuery}
                        onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(0); }}
                    />
                </div>
                <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Role</span>
                    <select value={roleFilter} onChange={(e) => { setRoleFilter(e.target.value); setCurrentPage(0); }}
                        className="bg-slate-50 border-none rounded-xl text-xs font-bold text-slate-600 py-2.5 pl-3 pr-8 focus:ring-2 focus:ring-slate-200">
                        {roles.map(r => <option key={r} value={r}>{r === 'ALL' ? 'All Roles' : ROLES_LABELS[r] || r}</option>)}
                    </select>
                </div>
                <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-2">Status</span>
                    <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(0); }}
                        className="bg-slate-50 border-none rounded-xl text-xs font-bold text-slate-600 py-2.5 pl-3 pr-8 focus:ring-2 focus:ring-slate-200">
                        <option value="ALL">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="suspended">Suspended</option>
                    </select>
                </div>
            </div>

            {/* User List Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-slate-50/50 border-b border-slate-100">
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">User Identity</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">System Role</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Territory / Unit</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Account Status</th>
                                <th className="px-6 py-4 text-left text-[10px] font-bold text-slate-400 uppercase tracking-widest">Security</th>
                                <th className="px-6 py-4 text-right text-[10px] font-bold text-slate-400 uppercase tracking-widest">Controls</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {pagedUsers.map((u) => (
                                <tr key={u.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-500 font-bold mr-3 border border-slate-200 shadow-sm">
                                                {u.fullName[0]}
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800">{u.fullName}</p>
                                                <p className="text-xs text-slate-500 font-medium">{u.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black tracking-tighter uppercase border flex w-fit items-center gap-1.5
                                            ${u.role === 'DISTRICT_ADMIN' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                                                u.role === 'ASHA_WORKER' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                                                    u.role === 'SUPER_ADMIN' ? 'bg-slate-800 text-white border-slate-700' :
                                                        u.role === 'PHC_ADMIN' ? 'bg-teal-50 text-teal-700 border-teal-100' :
                                                            'bg-slate-50 text-slate-600 border-slate-100'}`}>
                                            {u.role === 'SUPER_ADMIN' && <i className="ri-shield-star-fill"></i>}
                                            {ROLES_LABELS[u.role] || u.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        {u.district ? (
                                            <div className="flex items-center text-xs font-bold text-slate-600">
                                                <i className="ri-map-pin-line mr-1.5 text-slate-400"></i>
                                                {u.district}
                                            </div>
                                        ) : (
                                            <span className="text-xs text-slate-400 italic">Global Access</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className={`flex items-center space-x-2 text-[10px] font-bold uppercase tracking-wider
                                            ${u.status === 'active' ? 'text-emerald-600' : u.status === 'suspended' ? 'text-red-500' : 'text-slate-400'}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${u.status === 'active' ? 'bg-emerald-500 animate-pulse' : u.status === 'suspended' ? 'bg-red-500' : 'bg-slate-300'}`}></span>
                                            <span>{u.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {u.mfaEnabled ? (
                                                <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded border border-emerald-100 font-bold uppercase">MFA ON</span>
                                            ) : (
                                                <span className="text-[10px] bg-amber-50 text-amber-600 px-2 py-0.5 rounded border border-amber-100 font-bold uppercase">MFA OFF</span>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button
                                                onClick={() => setEditUser({ ...u })}
                                                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
                                                title="Edit Profile"
                                            >
                                                <i className="ri-edit-line text-lg"></i>
                                            </button>
                                            <button
                                                onClick={() => handleResetPassword(u.email)}
                                                className="p-2 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-lg transition-all"
                                                title="Reset Password"
                                            >
                                                <i className="ri-key-2-line text-lg"></i>
                                            </button>
                                            <div className="h-4 w-px bg-slate-200 mx-1"></div>
                                            <button
                                                onClick={() => setSuspendUserId(u.id)}
                                                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                title={u.status === 'active' ? 'Suspend Account' : 'Reactivate Account'}
                                            >
                                                <i className={u.status === 'active' ? 'ri-forbid-2-line text-lg' : 'ri-checkbox-circle-line text-lg'}></i>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-slate-50 flex items-center justify-between bg-slate-50/30">
                    <p className="text-xs text-slate-500 font-medium">
                        Showing <span className="font-bold text-slate-900">{pagedUsers.length}</span> of <span className="font-bold text-slate-900">{filteredUsers.length}</span> users
                        (Page {currentPage + 1} of {Math.max(1, pageCount)})
                    </p>
                    <div className="flex space-x-2">
                        <button
                            disabled={currentPage === 0}
                            onClick={() => setCurrentPage(p => Math.max(0, p - 1))}
                            className="px-3 py-1.5 bg-white text-slate-700 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                        >Previous</button>
                        <button
                            disabled={currentPage >= pageCount - 1}
                            onClick={() => setCurrentPage(p => Math.min(pageCount - 1, p + 1))}
                            className="px-3 py-1.5 bg-white text-slate-700 rounded-lg border border-slate-200 text-xs font-bold hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                        >Next</button>
                    </div>
                </div>
            </div>

            {/* Bulk Workspace Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
                    <div className="absolute -right-6 -bottom-6 opacity-10 group-hover:scale-110 transition-transform duration-700">
                        <i className="ri-upload-cloud-2-line text-9xl"></i>
                    </div>
                    <div className="relative z-10">
                        <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4 border border-white/5">
                            <i className="ri-group-line text-xl"></i>
                        </div>
                        <h3 className="text-lg font-bold mb-1">Bulk User Provisioning</h3>
                        <p className="text-xs text-slate-400 mb-6 leading-relaxed max-w-xs">Upload a CSV to seed new districts or PHCs with pre-configured workers. Supports auto-email invites.</p>
                        <button
                            onClick={handleUploadCSV}
                            className="px-5 py-2.5 bg-indigo-500 text-white font-bold rounded-xl text-xs hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-900/20 border border-indigo-400/20"
                        >
                            <i className="ri-upload-2-line mr-1"></i> Upload CSV Batch
                        </button>
                    </div>
                </div>
                <div className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-6 border border-slate-100 shadow-sm">
                    <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center mb-4 border border-slate-200 text-slate-500">
                        <i className="ri-shield-keyhole-line text-xl"></i>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Role Matrix Control</h3>
                    <p className="text-xs text-slate-500 mb-6 leading-relaxed max-w-md">Granularly toggle system permissions for each role globally across all districts. Changes propagate immediately.</p>
                    <button
                        onClick={() => setPermMatrixOpen(true)}
                        className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-50 transition-all"
                    >
                        Edit Permission Matrix
                    </button>
                </div>
            </div>

            {/* MODALS */}

            {/* Provision User Modal */}
            {provisionOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
                        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2"><i className="ri-user-add-line text-gov-blue"></i> Provision New User</h3>
                            <button onClick={() => setProvisionOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="ri-close-line text-xl"></i></button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name *</label>
                                <input type="text" className="gov-input" placeholder="e.g. Priya Sharma" value={provision.name} onChange={e => setProvision(p => ({ ...p, name: e.target.value }))} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Email Address *</label>
                                <input type="email" className="gov-input" placeholder="e.g. priya@health.gov.in" value={provision.email} onChange={e => setProvision(p => ({ ...p, email: e.target.value }))} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">System Role</label>
                                <select className="gov-select w-full" value={provision.role} onChange={e => setProvision(p => ({ ...p, role: e.target.value }))}>
                                    {allRoles.map(r => <option key={r} value={r}>{ROLES_LABELS[r]}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">District (optional)</label>
                                <input type="text" className="gov-input" placeholder="e.g. Nalgonda" value={provision.district} onChange={e => setProvision(p => ({ ...p, district: e.target.value }))} />
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-100 flex gap-2 justify-end">
                            <button onClick={() => setProvisionOpen(false)} className="gov-btn-secondary px-4 py-2 text-sm">Cancel</button>
                            <button onClick={handleProvisionSubmit} className="gov-btn px-4 py-2 text-sm">Create User & Send Invite</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit User Modal */}
            {editUser && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
                        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2"><i className="ri-edit-line text-gov-blue"></i> Edit User Profile</h3>
                            <button onClick={() => setEditUser(null)} className="text-gray-400 hover:text-gray-600"><i className="ri-close-line text-xl"></i></button>
                        </div>
                        <div className="p-5 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Full Name</label>
                                <input type="text" className="gov-input" value={editUser.fullName} onChange={e => setEditUser(u => u ? { ...u, fullName: e.target.value } : null)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
                                <input type="email" className="gov-input" value={editUser.email} onChange={e => setEditUser(u => u ? { ...u, email: e.target.value } : null)} />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Role</label>
                                <select className="gov-select w-full" value={editUser.role} onChange={e => setEditUser(u => u ? { ...u, role: e.target.value as any } : null)}>
                                    {allRoles.map(r => <option key={r} value={r}>{ROLES_LABELS[r]}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs font-semibold text-gray-600 mb-1">Status</label>
                                <select className="gov-select w-full" value={editUser.status} onChange={e => setEditUser(u => u ? { ...u, status: e.target.value } : null)}>
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                            </div>
                        </div>
                        <div className="p-4 border-t border-gray-100 flex gap-2 justify-end">
                            <button onClick={() => setEditUser(null)} className="gov-btn-secondary px-4 py-2 text-sm">Cancel</button>
                            <button onClick={handleEditSubmit} className="gov-btn px-4 py-2 text-sm">Save Changes</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Suspend Confirm */}
            {suspendUserId && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-sm mx-4 p-6 text-center">
                        <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-forbid-2-line text-2xl text-red-500"></i>
                        </div>
                        <h3 className="font-bold text-gray-900 mb-1">Confirm Action</h3>
                        <p className="text-sm text-gray-500 mb-6">
                            {users.find(u => u.id === suspendUserId)?.status === 'active'
                                ? 'This will suspend the account immediately. The user will lose all access.'
                                : 'This will reactivate the account and restore access.'}
                        </p>
                        <div className="flex gap-3 justify-center">
                            <button onClick={() => setSuspendUserId(null)} className="gov-btn-secondary px-5 py-2 text-sm">Cancel</button>
                            <button onClick={handleSuspendConfirm} className="px-5 py-2 bg-red-600 text-white font-semibold rounded-lg text-sm hover:bg-red-700 transition-colors">Confirm</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Permission Matrix Modal */}
            {permMatrixOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn">
                    <div className="bg-white rounded-xl shadow-2xl w-full max-w-3xl mx-4 max-h-[80vh] overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2"><i className="ri-shield-keyhole-line text-gov-blue"></i> Role Permission Matrix</h3>
                            <button onClick={() => setPermMatrixOpen(false)} className="text-gray-400 hover:text-gray-600"><i className="ri-close-line text-xl"></i></button>
                        </div>
                        <div className="overflow-auto flex-1">
                            <table className="w-full text-xs">
                                <thead className="sticky top-0 bg-gray-50 border-b border-gray-200">
                                    <tr>
                                        <th className="text-left px-4 py-3 font-semibold text-gray-600">Feature / Permission</th>
                                        {allRoles.map(r => (
                                            <th key={r} className="px-4 py-3 text-center font-semibold text-gray-600">{ROLES_LABELS[r]}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {Object.entries(featureToggles).map(([feature, roles]) => (
                                        <tr key={feature} className="hover:bg-gray-50">
                                            <td className="px-4 py-3 font-medium text-gray-800">{feature}</td>
                                            {allRoles.map(role => (
                                                <td key={role} className="px-4 py-3 text-center">
                                                    <button
                                                        onClick={() => togglePerm(feature, role)}
                                                        className={`w-10 h-5 rounded-full transition-all relative inline-block ${roles.includes(role) ? 'bg-gov-blue' : 'bg-gray-200'}`}
                                                    >
                                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${roles.includes(role) ? 'left-5' : 'left-0.5'}`}></div>
                                                    </button>
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="p-4 border-t border-gray-100 flex justify-end gap-2">
                            <button onClick={() => setPermMatrixOpen(false)} className="gov-btn-secondary px-4 py-2 text-sm">Cancel</button>
                            <button onClick={() => { setPermMatrixOpen(false); success('Permission matrix saved. Changes propagated to all roles.'); }} className="gov-btn px-4 py-2 text-sm">Save Matrix</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
