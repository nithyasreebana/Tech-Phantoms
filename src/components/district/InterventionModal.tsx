import React, { useState } from 'react';

interface InterventionModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function InterventionModal({ isOpen, onClose }: InterventionModalProps) {
    const [targetType, setTargetType] = useState<'ASHA' | 'DOCTOR'>('ASHA');
    const [actionType, setActionType] = useState('');
    const [village, setVillage] = useState('');
    const [instructions, setInstructions] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            alert(`Intervention Triggered!\nTarget: ${targetType}\nAction: ${actionType}\nVillage: ${village}`);
            setIsSubmitting(false);
            onClose();
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-900 text-white">
                    <div>
                        <h2 className="text-lg font-bold">Trigger Intervention</h2>
                        <p className="text-xs text-slate-400">Deploy resources or issue health alerts</p>
                    </div>
                    <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
                        <i className="ri-close-line text-2xl"></i>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    {/* Target Selection */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                        <button
                            type="button"
                            onClick={() => setTargetType('ASHA')}
                            className={`p-3 rounded-xl border transition-all text-sm font-bold flex items-center justify-center gap-2
                                ${targetType === 'ASHA' ? 'bg-purple-50 border-purple-200 text-purple-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                        >
                            <i className="ri-user-heart-line text-lg"></i>
                            ASHA Network
                        </button>
                        <button
                            type="button"
                            onClick={() => setTargetType('DOCTOR')}
                            className={`p-3 rounded-xl border transition-all text-sm font-bold flex items-center justify-center gap-2
                                ${targetType === 'DOCTOR' ? 'bg-teal-50 border-teal-200 text-teal-700' : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'}`}
                        >
                            <i className="ri-stethoscope-line text-lg"></i>
                            Medical Support
                        </button>
                    </div>

                    {/* Dynamic Fields based on Target */}
                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Action Type</label>
                        <select
                            required
                            className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-sm"
                            value={actionType}
                            onChange={(e) => setActionType(e.target.value)}
                        >
                            <option value="">Select Action...</option>
                            {targetType === 'ASHA' ? (
                                <>
                                    <option value="survey">Conduct Health Survey</option>
                                    <option value="awareness">Organize Awareness Camp</option>
                                    <option value="chlorination">Check Water Chlorination</option>
                                    <option value="followup">Follow-up High Risk Cases</option>
                                </>
                            ) : (
                                <>
                                    <option value="medical_camp">Organize Medical Camp</option>
                                    <option value="staff_support">Request Staff Support</option>
                                    <option value="emergency_triage">Emergency Triage</option>
                                    <option value="medicine_stock">Stock Replenishment</option>
                                </>
                            )}
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Target Sector / Village</label>
                        <select
                            required
                            className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-sm"
                            value={village}
                            onChange={(e) => setVillage(e.target.value)}
                        >
                            <option value="">Select Location...</option>
                            <option value="All Sectors">All Sectors (District Wide)</option>
                            <option value="Village Sector A">Village Sector A</option>
                            <option value="Village Sector B">Village Sector B</option>
                            <option value="Village Sector C">Village Sector C</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Instructions / Notes</label>
                        <textarea
                            required
                            rows={3}
                            placeholder="Enter specific instructions..."
                            className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-slate-900 focus:border-slate-900 outline-none transition-all text-sm"
                            value={instructions}
                            onChange={(e) => setInstructions(e.target.value)}
                        ></textarea>
                    </div>

                    <div className="pt-2 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-2.5 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className={`flex-1 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-75 cursor-not-allowed' : ''}`}
                        >
                            {isSubmitting ? <i className="ri-loader-4-line animate-spin"></i> : <i className="ri-send-plane-fill"></i>}
                            {isSubmitting ? 'Sending...' : 'Issue Order'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
