import { useState } from 'react';
import AshaLayout from '../../components/layout/AshaLayout';

export default function EscalationForm() {
    return (
        <AshaLayout title="Escalate Critical Case" showBack backPath="/asha/dashboard">
            <div className="p-4 md:p-8 max-w-3xl mx-auto w-full">
                <div className="bg-red-50 rounded-3xl border border-red-100 p-6 md:p-8 shadow-sm space-y-6 animate-fadeIn">
                    <h2 className="text-xl font-bold text-red-700 flex items-center gap-2">
                        <i className="ri-alarm-warning-fill text-red-600"></i>
                        Emergency Escalation
                    </h2>
                    <p className="text-sm text-red-600/80 -mt-4">Use this form only for critical cases requiring immediate medical officer intervention.</p>

                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-red-400 uppercase tracking-widest ml-1">Patient Name</label>
                        <input type="text" className="w-full p-4 bg-white rounded-2xl border border-red-100 font-bold text-navy outline-none focus:border-red-500 transition-all" placeholder="Full Name" />
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-red-400 uppercase tracking-widest ml-1">Age</label>
                            <input type="number" className="w-full p-4 bg-white rounded-2xl border border-red-100 font-bold text-navy outline-none focus:border-red-500 transition-all" placeholder="Yrs" />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-red-400 uppercase tracking-widest ml-1">Current Condition</label>
                            <select className="w-full p-4 bg-white rounded-2xl border border-red-100 font-bold text-navy outline-none focus:border-red-500 transition-all">
                                <option>High Fever (&gt;104°F)</option>
                                <option>Severe Dehydration</option>
                                <option>Difficulty Breathing</option>
                                <option>Unconscious / Seizures</option>
                                <option>Severe Injury</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-red-400 uppercase tracking-widest ml-1">Description of Emergency</label>
                        <textarea rows={3} className="w-full p-4 bg-white rounded-2xl border border-red-100 font-medium text-navy outline-none focus:border-red-500 transition-all resize-none" placeholder="Describe symptoms and immediate actions taken..."></textarea>
                    </div>

                    <div className="flex items-center gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 accent-red-600 rounded" />
                            <span className="text-xs font-bold text-red-700">I confirm this is a critical emergency.</span>
                        </label>
                    </div>

                    <button className="w-full py-4 bg-red-600 text-white rounded-xl font-bold shadow-lg shadow-red-200 hover:bg-red-700 transition-all">
                        Alert Medical Officer Immediately
                    </button>
                </div>
            </div>
        </AshaLayout>
    );
}
