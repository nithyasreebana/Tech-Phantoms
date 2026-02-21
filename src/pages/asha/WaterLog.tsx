import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSurveillance } from '../../context/SurveillanceContext';
import AshaLayout from '../../components/layout/AshaLayout';

export default function WaterLog() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        location: user?.profile?.village || '',
        sourceType: 'Hand Pump',
        usagePurpose: 'Drinking / Cooking',
        turbidity: 'Clear',
        odor: 'None',
        taste: 'Normal',
        visibleContamination: 'None',
        recentIllness: 'No',
        photos: [] as string[],
        notes: '',
    });

    const { addWaterReport } = useSurveillance();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const riskLevel =
            (formData.turbidity !== 'Clear' ? 1 : 0) +
            (formData.odor !== 'None' ? 1 : 0) +
            (formData.visibleContamination !== 'None' ? 1 : 0) +
            (formData.recentIllness === 'Yes' ? 2 : 0);

        const finalStatus = riskLevel >= 2 ? 'Contaminated' : riskLevel === 1 ? 'Suspect' : 'Safe';

        addWaterReport({
            source: formData.sourceType,
            status: finalStatus,
            location: formData.location
        });

        await new Promise(resolve => setTimeout(resolve, 800));
        setLoading(false);
        setSuccess(true);
    };

    const downloadReport = () => {
        const text = `
WATER QUALITY ASSESSMENT REPORT
-------------------------------
Date: ${new Date().toLocaleDateString()}
Reported By: ${user?.profile?.fullName || 'ASHA Worker'}
ID: ${user?.id}

SOURCE & USAGE
--------------
Location: ${formData.location}
Source Type: ${formData.sourceType}
Usage Purpose: ${formData.usagePurpose}

PHYSICAL PARAMETERS
-------------------
Turbidity: ${formData.turbidity}
Odor: ${formData.odor}
Taste: ${formData.taste}
Visible Contamination: ${formData.visibleContamination}

HEALTH CORRELATION
------------------
Recent Illness in Area: ${formData.recentIllness}

NOTES & OBSERVATIONS
--------------------
${formData.notes}

Status: Submitted for District Analysis
        `.trim();

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Water_Quality_${formData.location.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (success) {
        return (
            <AshaLayout title="Water Monitoring" showBack>
                <div className="flex items-center justify-center p-4 h-full">
                    <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center animate-fadeIn border border-gray-100">
                        <div className="w-20 h-20 bg-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-200">
                            <i className="ri-drop-line text-4xl text-white"></i>
                        </div>
                        <h2 className="text-2xl font-bold text-navy mb-2">Report Logged Successfully</h2>
                        <p className="text-gray-500 text-sm mb-8">
                            Water quality constraints have been recorded. Alerts will be generated for high-risk sources.
                        </p>

                        <div className="space-y-3">
                            <button
                                onClick={downloadReport}
                                className="w-full py-4 bg-white border-2 border-gray-100 text-navy rounded-xl font-bold hover:border-teal-100 hover:bg-teal-50 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="ri-download-line text-lg"></i>
                                Download Report Copy
                            </button>
                            <button
                                onClick={() => {
                                    setSuccess(false);
                                    setFormData({ ...formData, sourceType: 'Hand Pump', turbidity: 'Clear', odor: 'None', taste: 'Normal', visibleContamination: 'None', recentIllness: 'No', photos: [], notes: '' });
                                }}
                                className="w-full py-4 bg-navy text-white rounded-xl font-bold shadow-lg shadow-navy/20 hover:bg-navy-dark transition-all"
                            >
                                Log Another Source
                            </button>
                        </div>
                    </div>
                </div>
            </AshaLayout>
        );
    }

    return (
        <AshaLayout title="Water Monitoring" showBack backPath="/asha/dashboard">
            <div className="p-4 md:p-8 max-w-4xl mx-auto w-full">
                <form onSubmit={handleSubmit} className="space-y-8 animate-slideInRight">

                    {/* 1. Source Identification */}
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                        <h3 className="text-sm font-bold text-navy border-b border-gray-50 pb-4 mb-6 flex items-center gap-2">
                            <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs">1</span>
                            Source & Usage Details
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Village / Landmark</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Source Type</label>
                                <select
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-navy appearance-none"
                                    value={formData.sourceType}
                                    onChange={(e) => setFormData({ ...formData, sourceType: e.target.value })}
                                >
                                    <option>Hand Pump</option>
                                    <option>Borewell</option>
                                    <option>Open Well</option>
                                    <option>Piped Supply (Public)</option>
                                    <option>Pond / Lake</option>
                                    <option>River / Stream</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Usage Purpose</label>
                                <select
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-navy appearance-none"
                                    value={formData.usagePurpose}
                                    onChange={(e) => setFormData({ ...formData, usagePurpose: e.target.value })}
                                >
                                    <option>Drinking / Cooking</option>
                                    <option>Washing / Bathing Only</option>
                                    <option>Agriculture / Irrigation</option>
                                    <option>Animals / Cattle</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* 2. Quality Parameters */}
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                        <h3 className="text-sm font-bold text-navy border-b border-gray-50 pb-4 mb-6 flex items-center gap-2">
                            <span className="w-6 h-6 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center text-xs">2</span>
                            Physical Quality Check
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Turbidity (Clarity)</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['Clear', 'Cloudy', 'Muddy'].map(opt => (
                                        <button
                                            type="button"
                                            key={opt}
                                            onClick={() => setFormData({ ...formData, turbidity: opt })}
                                            className={`p-3 rounded-xl border-2 text-xs font-bold transition-all ${formData.turbidity === opt ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-50 text-gray-400'}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Odor</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['None', 'Foul', 'Chemical'].map(opt => (
                                        <button
                                            type="button"
                                            key={opt}
                                            onClick={() => setFormData({ ...formData, odor: opt })}
                                            className={`p-3 rounded-xl border-2 text-xs font-bold transition-all ${formData.odor === opt ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-50 text-gray-400'}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Visible Contamination</label>
                                <select
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-teal-500 transition-all font-bold text-navy appearance-none"
                                    value={formData.visibleContamination}
                                    onChange={(e) => setFormData({ ...formData, visibleContamination: e.target.value })}
                                >
                                    <option value="None">None Visible</option>
                                    <option value="Algae">Green Algae</option>
                                    <option value="Insects">Insects / Larvae</option>
                                    <option value="Garbage">Garbage / Waste</option>
                                    <option value="Oil">Oil Sheen</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Recent Illness Cases in Area?</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {['Yes', 'No'].map(opt => (
                                        <button
                                            type="button"
                                            key={opt}
                                            onClick={() => setFormData({ ...formData, recentIllness: opt })}
                                            className={`p-3 rounded-xl border-2 text-xs font-bold transition-all ${formData.recentIllness === opt ? opt === 'Yes' ? 'border-red-500 bg-red-50 text-red-600' : 'border-green-500 bg-green-50 text-green-600' : 'border-gray-50 text-gray-400'}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. Evidence & Notes */}
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                        <h3 className="text-sm font-bold text-navy border-b border-gray-50 pb-4 mb-6 flex items-center gap-2">
                            <span className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs">3</span>
                            Evidence & Notes
                        </h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Upload Photos (Optional)</label>
                                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 flex flex-col items-center justify-center text-gray-400 hover:border-blue-400 hover:bg-blue-50 transition-all cursor-pointer">
                                    <i className="ri-camera-lens-line text-3xl mb-2"></i>
                                    <span className="text-xs font-bold">Tap to Capture / Upload</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Additional Notes</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-navy"
                                    placeholder="e.g. Broken platform, rust issues..."
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-4 pt-4 pb-8">
                        <button
                            type="button"
                            onClick={() => navigate('/asha/dashboard')}
                            className="px-8 py-4 bg-white border border-gray-200 text-gray-500 rounded-xl font-bold hover:bg-gray-50 transition-all"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 py-4 bg-navy text-white rounded-xl font-bold shadow-xl shadow-navy/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
                        >
                            {loading ? <i className="ri-loader-4-line animate-spin text-xl"></i> : <i className="ri-send-plane-fill text-xl"></i>}
                            <span>Submit Quality Report</span>
                        </button>
                    </div>

                </form>
            </div>
        </AshaLayout>
    );
}
