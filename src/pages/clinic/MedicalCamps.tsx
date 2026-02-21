import React, { useState } from 'react';
import DoctorLayout from '../../components/layout/DoctorLayout';

const mockCamps = [
    { id: 1, name: 'Maternal Health Drive', location: 'Majuli Sector 4 Community Hall', date: '2025-02-24', time: '09:00 AM - 04:00 PM', asha: 'Anjali Das', status: 'upcoming', confirmed: false },
    { id: 2, name: 'Vector-Borne Disease Screening', location: 'Barshapara Primary School', date: '2025-03-01', time: '10:00 AM - 05:00 PM', asha: 'Rina Devi', status: 'planned', confirmed: true },
];

const mockNotifications = [
    { id: 1, title: 'Urgent: Malaria Outreach Required', message: 'District Health Office has mandated a screening camp in Sector 4 due to rising cases. Please coordinate with ASHA Anjali Das.', date: 'Today, 10:30 AM', priority: 'high' },
    { id: 2, title: 'Vaccine Supply Arrival', message: 'New batch of JE vaccines will transform to your PHC tomorrow. Ensure cold chain storage is ready.', date: 'Yesterday, 04:15 PM', priority: 'normal' },
];

export default function MedicalCamps() {
    const [camps, setCamps] = useState(mockCamps);
    const [selectedCamp, setSelectedCamp] = useState<typeof mockCamps[0] | null>(null);

    const toggleConfirmation = (id: number) => {
        setCamps(camps.map(c => c.id === id ? { ...c, confirmed: !c.confirmed } : c));
    };

    return (
        <DoctorLayout title="Medical Camps & Logistics">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Notifications Panel */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                        <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                            <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">District Alerts</h3>
                            <span className="bg-red-100 text-red-600 text-[10px] px-2 py-0.5 rounded-full font-bold">{mockNotifications.length} New</span>
                        </div>
                        <div className="divide-y divide-slate-50">
                            {mockNotifications.map(n => (
                                <div key={n.id} className="p-5 hover:bg-slate-50 transition-colors">
                                    <div className="flex gap-3">
                                        <div className={`mt-1 min-w-[3px] rounded-full ${n.priority === 'high' ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                                        <div>
                                            <p className={`text-xs font-bold ${n.priority === 'high' ? 'text-red-600' : 'text-slate-700'}`}>{n.title}</p>
                                            <p className="text-xs text-slate-500 mt-1 leading-relaxed">{n.message}</p>
                                            <p className="text-[10px] text-slate-400 mt-2">{n.date}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden">
                        <div className="absolute -right-6 -bottom-6 text-white/10">
                            <i className="ri-road-map-line text-9xl"></i>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Resource Planning</h3>
                        <p className="text-xs text-white/80 mb-4 leading-relaxed">Ensure all medical kits regarding upcoming camps are indented 48 hours prior.</p>
                        <button className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-xs font-bold border border-white/30 transition-colors">
                            Check Inventory
                        </button>
                    </div>
                </div>

                {/* Camps Schedule */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-slate-800">Camp Schedule</h3>
                                <p className="text-xs text-slate-500">Upcoming community outreach programs</p>
                            </div>
                            <button className="px-4 py-2 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-xl hover:bg-indigo-100 transition-colors flex items-center gap-2">
                                <i className="ri-add-line"></i> Propose New Camp
                            </button>
                        </div>

                        <div className="p-6 space-y-4">
                            {camps.map(camp => (
                                <div key={camp.id} className={`rounded-xl border transition-all ${camp.confirmed ? 'border-green-200 bg-green-50/30' : 'border-slate-200 hover:border-indigo-200'}`}>
                                    <div className="p-5 flex flex-col md:flex-row gap-6">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <span className="p-2 bg-white border border-slate-100 rounded-lg text-indigo-600 shadow-sm">
                                                    <i className="ri-calendar-event-fill text-xl"></i>
                                                </span>
                                                <div>
                                                    <h4 className="font-black text-slate-800">{camp.name}</h4>
                                                    <p className="text-xs text-slate-500 font-bold">{camp.date} • {camp.time}</p>
                                                </div>
                                            </div>

                                            <div className="ml-14 space-y-1">
                                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                                    <i className="ri-map-pin-line text-slate-400"></i> {camp.location}
                                                </p>
                                                <p className="text-sm text-slate-600 flex items-center gap-2">
                                                    <i className="ri-user-star-line text-slate-400"></i> Coord: {camp.asha} (ASHA)
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-col gap-2 min-w-[140px] border-l border-slate-100 pl-6 md:pl-6">
                                            {camp.confirmed ? (
                                                <button onClick={() => toggleConfirmation(camp.id)} className="w-full py-2 bg-green-100 text-green-700 text-xs font-bold rounded-lg hover:bg-green-200 transition-colors flex items-center justify-center gap-2">
                                                    <i className="ri-checkbox-circle-fill"></i> Confirmed
                                                </button>
                                            ) : (
                                                <button onClick={() => toggleConfirmation(camp.id)} className="w-full py-2 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2">
                                                    Confirm
                                                </button>
                                            )}

                                            <button className="w-full py-2 bg-white border border-slate-200 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-50 transition-colors">
                                                Msg ASHA
                                            </button>
                                            <button
                                                onClick={() => setSelectedCamp(selectedCamp?.id === camp.id ? null : camp)}
                                                className="w-full py-2 text-slate-400 text-[10px] font-bold uppercase hover:text-indigo-600 transition-colors"
                                            >
                                                {selectedCamp?.id === camp.id ? 'Hide Details' : 'View Logistics'}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Expanded Logistics */}
                                    {selectedCamp?.id === camp.id && (
                                        <div className="px-5 pb-5 ml-14 animate-in slide-in-from-top-2 duration-200">
                                            <div className="p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                                                <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Preparation Checklist</h5>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {['Vaccine Carrier', 'BP Apparatus', 'ORS Packets', 'Paracetamol Stock'].map((item, i) => (
                                                        <label key={i} className="flex items-center gap-2 cursor-pointer">
                                                            <input type="checkbox" className="accent-indigo-600 rounded" defaultChecked={i < 2} />
                                                            <span className="text-xs font-medium text-slate-700">{item}</span>
                                                        </label>
                                                    ))}
                                                </div>
                                                <div className="mt-3 pt-3 border-t border-slate-100">
                                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5">Doctor's Notes</p>
                                                    <textarea className="w-full p-2 bg-slate-50 rounded-lg text-xs border border-slate-200" rows={2} placeholder="Add specific instructions for ASHA..."></textarea>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </DoctorLayout>
    );
}
