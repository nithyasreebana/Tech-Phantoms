import { useState } from 'react';
import { useCommunication } from '../../context/CommunicationContext';
import { useAuth } from '../../context/AuthContext';
import { DirectiveCategory, DirectivePriority, DirectiveType } from '../../types/directive-types';

export default function AIMS_Dispatcher() {
    const { sendDirective } = useCommunication();
    const { user } = useAuth();
    const [form, setForm] = useState({
        title: '',
        description: '',
        category: 'Advisory' as DirectiveCategory,
        priority: 'medium' as DirectivePriority,
        type: 'order' as DirectiveType,
        targetArea: '',
        actionRequired: false,
        dueDate: ''
    });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        sendDirective({
            ...form,
            senderId: user?.id || 'unknown',
            senderName: user?.profile?.fullName || 'Health Authority',
            senderRole: user?.role || 'OFFICIAL',
            target: {
                level: user?.role === 'STATE_AUTHORITY' ? 'DISTRICT' : 'ASHA',
                districts: form.targetArea ? [form.targetArea] : []
            },
            affectedArea: form.targetArea || 'All Jurisdictions'
        });
        setSent(true);
        setForm({
            title: '',
            description: '',
            category: 'Advisory',
            priority: 'medium',
            type: 'order',
            targetArea: '',
            actionRequired: false,
            dueDate: ''
        });
        setTimeout(() => setSent(false), 3000);
    };

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gov-blue/10 rounded-xl flex items-center justify-center text-gov-blue">
                    <i className="ri-broadcast-fill text-xl"></i>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-none">Official Dispatch System</h3>
                    <p className="text-xs text-slate-500 mt-1 uppercase tracking-wider font-bold">AIMS Command Center</p>
                </div>
            </div>

            {sent && (
                <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
                    <i className="ri-check-double-line text-emerald-600 text-xl"></i>
                    <p className="text-emerald-800 font-bold text-sm">Directive dispatched successfully across the hierarchy!</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="md:col-span-2">
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Subject / Title</label>
                        <input
                            type="text"
                            value={form.title}
                            onChange={e => setForm({ ...form, title: e.target.value })}
                            className="gov-input w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-gov-blue/10 outline-none transition-all"
                            placeholder="e.g. Immediate Vector Control Campaign - Monsoon 2026"
                            required
                        />
                    </div>

                    <div>
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Category</label>
                        <select
                            value={form.category}
                            onChange={e => setForm({ ...form, category: e.target.value as DirectiveCategory })}
                            className="gov-input w-full p-3 border border-slate-200 rounded-xl outline-none"
                        >
                            <option>Advisory</option>
                            <option>Alert</option>
                            <option>Camp</option>
                            <option>Policy</option>
                            <option>Intervention</option>
                            <option>Instruction</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Priority Level</label>
                        <select
                            value={form.priority}
                            onChange={e => setForm({ ...form, priority: e.target.value as DirectivePriority })}
                            className={`w-full p-3 border rounded-xl outline-none font-bold ${form.priority === 'critical' ? 'bg-red-50 border-red-200 text-red-700' :
                                    form.priority === 'high' ? 'bg-orange-50 border-orange-200 text-orange-700' :
                                        'bg-slate-50 border-slate-200 text-slate-700'
                                }`}
                        >
                            <option value="low">Low Priority</option>
                            <option value="medium">Medium Priority</option>
                            <option value="high">High Priority</option>
                            <option value="critical">Critical / Emergency</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Target Area / Entity</label>
                        <input
                            type="text"
                            value={form.targetArea}
                            onChange={e => setForm({ ...form, targetArea: e.target.value })}
                            className="gov-input w-full p-3 border border-slate-200 rounded-xl outline-none"
                            placeholder="e.g. Hyderabad, Nalgonda, or All"
                        />
                    </div>

                    <div>
                        <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Deadline (Optional)</label>
                        <input
                            type="date"
                            value={form.dueDate}
                            onChange={e => setForm({ ...form, dueDate: e.target.value })}
                            className="gov-input w-full p-3 border border-slate-200 rounded-xl outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label className="text-xs font-black text-slate-500 uppercase tracking-widest block mb-2">Detailed Directive / Instructions</label>
                    <textarea
                        value={form.description}
                        onChange={e => setForm({ ...form, description: e.target.value })}
                        className="gov-input w-full p-3 border border-slate-200 rounded-xl h-32 resize-none outline-none"
                        placeholder="Provide full details, protocols, and required actions for lower-level users..."
                        required
                    />
                </div>

                <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                    <input
                        type="checkbox"
                        id="actionReq"
                        checked={form.actionRequired}
                        onChange={e => setForm({ ...form, actionRequired: e.target.checked })}
                        className="w-4 h-4 text-gov-blue rounded border-gray-300 focus:ring-gov-blue/20"
                    />
                    <label htmlFor="actionReq" className="text-sm font-bold text-slate-600 cursor-pointer">
                        Requirement: Recipient must submit a compliance report / proof of action
                    </label>
                </div>

                <button
                    type="submit"
                    className={`w-full py-4 transition-all active:scale-[0.98] flex items-center justify-center gap-3 text-white font-black uppercase tracking-widest rounded-xl shadow-lg shadow-gov-blue/20 ${form.priority === 'critical' ? 'bg-gov-red hover:bg-gov-red-dark' : 'bg-gov-blue hover:bg-gov-blue-dark'
                        }`}
                >
                    <i className="ri-send-plane-fill"></i>
                    Dispatch Directive to Hierarchy
                </button>
            </form>
        </div>
    );
}
