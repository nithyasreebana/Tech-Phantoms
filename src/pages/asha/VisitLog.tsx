import { useState } from 'react';
import AshaLayout from '../../components/layout/AshaLayout';

export default function VisitLog() {
    const [formData, setFormData] = useState({
        familyName: '',
        headOfFamily: '',
        location: '',
        visitDate: new Date().toISOString().split('T')[0],
        purpose: 'Routine Checkup',
        observations: '',
        nextVisitDue: '',
    });

    return (
        <AshaLayout title="Household Visit Enty" showBack backPath="/asha/dashboard">
            <div className="p-4 md:p-8 max-w-3xl mx-auto w-full">
                <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm space-y-6 animate-fadeIn">
                    <h2 className="text-xl font-bold text-navy flex items-center gap-2">
                        <i className="ri-home-smile-line text-blue-500"></i>
                        Log Household Visit
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Family Name</label>
                            <input
                                type="text"
                                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-blue-500 transition-all"
                                placeholder="e.g. Sharma Family"
                                value={formData.familyName}
                                onChange={(e) => setFormData({ ...formData, familyName: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Head of Family</label>
                            <input
                                type="text"
                                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-blue-500 transition-all"
                                placeholder="Name"
                                value={formData.headOfFamily}
                                onChange={(e) => setFormData({ ...formData, headOfFamily: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2 md:col-span-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Location / House No.</label>
                            <input
                                type="text"
                                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-blue-500 transition-all"
                                placeholder="Address"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Visit Purpose</label>
                            <select
                                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-blue-500 transition-all"
                                value={formData.purpose}
                                onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                            >
                                <option>Routine Checkup</option>
                                <option>Maternal Care (ANC/PNC)</option>
                                <option>Child Immunization</option>
                                <option>Family Planning</option>
                                <option>TB/Leprosy Screening</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Visit Date</label>
                            <input
                                type="date"
                                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-bold text-navy outline-none focus:border-blue-500 transition-all"
                                value={formData.visitDate}
                                onChange={(e) => setFormData({ ...formData, visitDate: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Observations</label>
                        <textarea
                            rows={3}
                            className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 font-medium text-navy outline-none focus:border-blue-500 transition-all resize-none"
                            placeholder="Health status, medicines checked, counseling given..."
                            value={formData.observations}
                            onChange={(e) => setFormData({ ...formData, observations: e.target.value })}
                        />
                    </div>

                    <div className="flex items-center gap-4 pt-4">
                        <button className="flex-1 py-4 bg-navy text-white rounded-xl font-bold shadow-lg hover:shadow-xl transition-all">
                            Save Visit Log
                        </button>
                    </div>

                </div>
            </div>
        </AshaLayout>
    );
}
