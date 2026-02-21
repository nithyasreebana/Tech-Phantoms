
import { useState } from 'react';
import AshaLayout from '../../components/layout/AshaLayout';
import { healthCamps } from '../../mocks/asha-mock-data';

export default function HealthCamps() {
    const [camps, setCamps] = useState(healthCamps);
    const [selectedCampId, setSelectedCampId] = useState<string | null>(null);
    const [confirmationStatus, setConfirmationStatus] = useState<{ [key: string]: 'pending' | 'confirmed' | 'changes_requested' }>({});
    const [notes, setNotes] = useState<{ [key: string]: string }>({});

    const handleStatusChange = (campId: string, status: 'confirmed' | 'changes_requested') => {
        setConfirmationStatus(prev => ({ ...prev, [campId]: status }));
        if (status === 'confirmed') {
            // Simulate generating document
            setTimeout(() => {
                alert("Confirmation Document Generated and Sent to Doctor!");
            }, 500);
        }
    };

    const handleGenerateDoc = (camp: any) => {
        const text = `
=== HEALTH CAMP CONFIRMATION ===
Camp: ${camp.name}
Date: ${camp.date}
ASHA Worker: Smt. Lakshmi Devi
Status: CONFIRMED

Notes:
${notes[camp.id] || 'No additional notes.'}

--------------------------------
Digital Signature: ASHA-VERIFIED-TOKEN-8822
`;
        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Camp_Confirmation_${camp.id}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <AshaLayout title="Health Camps">
            <div className="p-4 md:p-6 max-w-5xl mx-auto w-full space-y-6">

                <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center">
                            <i className="ri-hospital-line text-blue-500 text-2xl"></i>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-navy">Camp Coordination</h2>
                            <p className="text-xs text-gray-400">Manage invitations and prepare for upcoming medical camps</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {camps.map(camp => {
                        const status = confirmationStatus[camp.id] || 'pending';
                        const isUpcoming = camp.status === 'Upcoming';

                        return (
                            <div key={camp.id} className={`bg-white rounded-3xl shadow-sm border overflow-hidden transition-all hover:shadow-md ${isUpcoming ? 'border-blue-100' : 'border-gray-100 opacity-80'}`}>
                                <div className={`h-2 w-full ${isUpcoming ? 'bg-blue-500' : 'bg-gray-300'}`}></div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-4">
                                        <span className={`px-3 py-1 text-[10px] font-bold uppercase rounded-full tracking-wider ${isUpcoming ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                                            {camp.status}
                                        </span>
                                        <span className="text-xs text-navy font-bold flex items-center gap-1">
                                            <i className="ri-calendar-event-line"></i> {camp.date}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-navy mb-2">{camp.name}</h3>
                                    <p className="text-sm text-gray-500 mb-4 line-clamp-2">Organized by {camp.doctor} for {camp.target}</p>

                                    {/* Action Area for Upcoming Camps */}
                                    {isUpcoming && (
                                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 space-y-4">
                                            {status === 'pending' ? (
                                                <>
                                                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Required Actions</div>
                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleStatusChange(camp.id, 'confirmed')}
                                                            className="flex-1 py-2.5 bg-emerald-500 text-white font-bold rounded-lg text-xs hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-200"
                                                        >
                                                            <i className="ri-check-line mr-1"></i> Confirm
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusChange(camp.id, 'changes_requested')}
                                                            className="flex-1 py-2.5 bg-white border border-slate-200 text-slate-600 font-bold rounded-lg text-xs hover:bg-slate-50"
                                                        >
                                                            Request Change
                                                        </button>
                                                    </div>
                                                    <textarea
                                                        className="w-full text-xs p-3 rounded-lg border border-slate-200 focus:outline-none focus:border-blue-400"
                                                        rows={2}
                                                        placeholder="Add notes for the doctor (optional)..."
                                                        value={notes[camp.id] || ''}
                                                        onChange={(e) => setNotes({ ...notes, [camp.id]: e.target.value })}
                                                    />
                                                </>
                                            ) : status === 'confirmed' ? (
                                                <div className="text-center space-y-3">
                                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                                                        <i className="ri-checkbox-circle-fill"></i> Participation Confirmed
                                                    </div>
                                                    <button
                                                        onClick={() => handleGenerateDoc(camp)}
                                                        className="w-full py-3 bg-white border-2 border-green-100 text-green-700 font-bold rounded-xl text-xs hover:bg-green-50 transition-all flex items-center justify-center gap-2"
                                                    >
                                                        <i className="ri-file-download-line font-normal text-lg"></i>
                                                        Download Official Confirmation
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="text-center p-4">
                                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-100 text-amber-700 rounded-full text-xs font-bold mb-2">
                                                        <i className="ri-time-line"></i> Change Requested
                                                    </div>
                                                    <p className="text-xs text-gray-500">Waiting for doctor's response.</p>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {/* Services Tags */}
                                    <div className="mt-4 flex flex-wrap gap-2">
                                        {camp.services.map((service, idx) => (
                                            <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-500 text-[10px] font-bold rounded">
                                                {service}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AshaLayout>
    );
}
