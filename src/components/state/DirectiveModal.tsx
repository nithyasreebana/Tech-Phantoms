import React, { useState } from 'react';
import { mockDistricts } from '../../mocks/admin-mock-data';

interface DirectiveModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function DirectiveModal({ isOpen, onClose }: DirectiveModalProps) {
    const [targetDistrict, setTargetDistrict] = useState('');
    const [directiveType, setDirectiveType] = useState('');
    const [priority, setPriority] = useState('Normal');
    const [instructions, setInstructions] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            alert(`Strategic Directive Issued!\nTarget: ${targetDistrict}\nType: ${directiveType}\nPriority: ${priority}`);
            setIsSubmitting(false);
            onClose();
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200">
                <div className="p-5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                    <div>
                        <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight">Issue Strategic Directive</h2>
                        <p className="text-xs text-slate-500 font-medium">State Command Authority • Official Order</p>
                    </div>
                    <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-200 hover:bg-slate-300 transition-colors">
                        <i className="ri-close-line text-slate-600"></i>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-5">

                    {/* Target Selection */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Target District</label>
                        <select
                            required
                            className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                            value={targetDistrict}
                            onChange={(e) => setTargetDistrict(e.target.value)}
                        >
                            <option value="">Select District...</option>
                            <option value="All Districts">All Districts (State-Wide)</option>
                            {mockDistricts.map(d => (
                                <option key={d.id} value={d.name}>{d.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Directive Type</label>
                            <select
                                required
                                className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                                value={directiveType}
                                onChange={(e) => setDirectiveType(e.target.value)}
                            >
                                <option value="">Select Action...</option>
                                <option value="Resource Allocation">Resource Allocation</option>
                                <option value="Emergency Alert">Emergency Alert</option>
                                <option value="Awareness Campaign">Awareness Campaign</option>
                                <option value="Containment Protocol">Containment Protocol</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Priority Level</label>
                            <select
                                required
                                className={`w-full p-3 rounded-xl border border-slate-300 outline-none transition-all text-sm font-bold ${priority === 'Critical' ? 'bg-red-50 text-red-700 border-red-200' :
                                        priority === 'High' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-slate-50 text-slate-700'
                                    }`}
                                value={priority}
                                onChange={(e) => setPriority(e.target.value)}
                            >
                                <option value="Normal">Normal</option>
                                <option value="High">High Priority</option>
                                <option value="Critical">Critical (Immediate)</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1.5">Instructions / Orders</label>
                        <textarea
                            required
                            rows={4}
                            placeholder="Enter specific instructions for the District Collector..."
                            className="w-full p-3 rounded-xl border border-slate-300 bg-slate-50 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm font-medium"
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                        ></textarea>
                    </div>

                    <div className="pt-2 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 bg-white border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg hover:shadow-indigo-200 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                        >
                            {isSubmitting ? <i className="ri-loader-4-line animate-spin"></i> : <i className="ri-send-plane-fill"></i>}
                            {isSubmitting ? 'Issuing...' : 'Issue Directive'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
