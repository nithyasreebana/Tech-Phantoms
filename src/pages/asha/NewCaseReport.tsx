import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useSurveillance } from '../../context/SurveillanceContext';
import AshaLayout from '../../components/layout/AshaLayout';

export default function NewCaseReport() {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const [formData, setFormData] = useState({
        patientName: '',
        patientId: '',
        age: '',
        gender: '',
        contactNumber: '',
        village: user?.profile?.village || '',
        existingConditions: '',
        symptoms: [] as string[],
        duration: '',
        severity: 'Moderate',
        temperature: '',
        bloodPressure: '',
        oxygenLevel: '',
        notes: '',
    });

    const symptomsList = [
        'Fever', 'Diarrhea', 'Vomiting', 'Cough', 'Breathing Difficulty',
        'Skin Rash', 'Jaundice', 'Abdominal Pain', 'Dehydration', 'Fatigue',
        'Headache', 'Body Pain', 'Chills', 'Loss of Taste/Smell'
    ];

    const handleSymptomToggle = (s: string) => {
        setFormData(prev => ({
            ...prev,
            symptoms: prev.symptoms.includes(s)
                ? prev.symptoms.filter(item => item !== s)
                : [...prev.symptoms, s]
        }));
    };

    const { addCase } = useSurveillance();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const fullNotes = `
Contact: ${formData.contactNumber}
Conditions: ${formData.existingConditions}
Vitals - Temp: ${formData.temperature}, BP: ${formData.bloodPressure}, SpO2: ${formData.oxygenLevel}
Notes: ${formData.notes}
        `.trim();

        // Add to central surveillance system
        addCase({
            village: formData.village,
            symptoms: formData.symptoms,
            diagnosis: 'Suspected Case'
        });

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 800));
        setLoading(false);
        setSuccess(true);
    };

    const downloadReport = () => {
        const text = `
HEALTH SURVEILLANCE REPORT
--------------------------
Date: ${new Date().toLocaleDateString()}
Report ID: ${Math.random().toString(36).substr(2, 9).toUpperCase()}
Reported By: ${user?.profile?.fullName || 'ASHA Worker'} (${user?.id})

PATIENT DEMOGRAPHICS
--------------------
Name: ${formData.patientName}
ID: ${formData.patientId || 'N/A'}
Age: ${formData.age}
Gender: ${formData.gender}
Village/Location: ${formData.village}
Contact: ${formData.contactNumber}

MEDICAL HISTORY
---------------
Existing Conditions: ${formData.existingConditions || 'None reported'}

CLINICAL PRESENTATION
---------------------
Symptoms: ${formData.symptoms.join(', ')}
Duration: ${formData.duration} days
Severity: ${formData.severity}

VITALS (If Measured)
--------------------
Temperature: ${formData.temperature || 'N/A'}
Blood Pressure: ${formData.bloodPressure || 'N/A'}
Oxygen Level (SpO2): ${formData.oxygenLevel || 'N/A'}

ADDITIONAL NOTES
----------------
${formData.notes}

STATUS: SUBMITTED TO DISTRICT SURVEILLANCE UNIT
        `.trim();

        const blob = new Blob([text], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Medical_Report_${formData.patientName.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    if (success) {
        return (
            <AshaLayout title="New Case Entry" showBack>
                <div className="flex items-center justify-center p-4 h-full">
                    <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 text-center animate-fadeIn border border-gray-100">
                        <div className="w-20 h-20 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200">
                            <i className="ri-check-line text-4xl text-white"></i>
                        </div>
                        <h2 className="text-2xl font-bold text-navy mb-2">Report Submitted Successfully</h2>
                        <p className="text-gray-500 text-sm mb-8">
                            The medical case report has been securely logged and transmitted to the PHC database.
                        </p>

                        <div className="space-y-3">
                            <button
                                onClick={downloadReport}
                                className="w-full py-4 bg-white border-2 border-gray-100 text-navy rounded-xl font-bold hover:border-blue-100 hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
                            >
                                <i className="ri-download-line text-lg"></i>
                                Download Report Copy
                            </button>
                            <button
                                onClick={() => {
                                    setSuccess(false);
                                    setFormData({ ...formData, patientName: '', patientId: '', age: '', gender: '', contactNumber: '', existingConditions: '', symptoms: [], duration: '', severity: 'Moderate', temperature: '', bloodPressure: '', oxygenLevel: '', notes: '' });
                                }}
                                className="w-full py-4 bg-navy text-white rounded-xl font-bold shadow-lg shadow-navy/20 hover:bg-navy-dark transition-all"
                            >
                                Submit New Report
                            </button>
                        </div>
                    </div>
                </div>
            </AshaLayout>
        );
    }

    return (
        <AshaLayout title="New Case Entry" showBack backPath="/asha/dashboard">
            <div className="p-4 md:p-8 max-w-4xl mx-auto w-full">
                <form onSubmit={handleSubmit} className="space-y-8 animate-slideInRight">

                    {/* 1. Patient Info */}
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                        <h3 className="text-sm font-bold text-navy border-b border-gray-50 pb-4 mb-6 flex items-center gap-2">
                            <span className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs">1</span>
                            Patient Demographics
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Patient Name</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                    placeholder="Full Name"
                                    value={formData.patientName}
                                    onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Patient ID / ABHA ID (Optional)</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                    placeholder="e.g. 123-456-7890"
                                    value={formData.patientId}
                                    onChange={(e) => setFormData({ ...formData, patientId: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Age</label>
                                    <input
                                        required
                                        type="number"
                                        className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                        placeholder="Yrs"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Gender</label>
                                    <select
                                        required
                                        className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 transition-all font-bold text-navy appearance-none"
                                        value={formData.gender}
                                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    >
                                        <option value="">Select</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Contact Number</label>
                                <input
                                    type="tel"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                    placeholder="Mobile Number"
                                    value={formData.contactNumber}
                                    onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Village / Location</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                    value={formData.village}
                                    onChange={(e) => setFormData({ ...formData, village: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* 2. Medical History & Vitals */}
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                        <h3 className="text-sm font-bold text-navy border-b border-gray-50 pb-4 mb-6 flex items-center gap-2">
                            <span className="w-6 h-6 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs">2</span>
                            Medical History & Vitals
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Temperature (°F)</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all font-bold text-navy"
                                    placeholder="98.6"
                                    value={formData.temperature}
                                    onChange={(e) => setFormData({ ...formData, temperature: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">BP (mmHg)</label>
                                <input
                                    type="text"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all font-bold text-navy"
                                    placeholder="120/80"
                                    value={formData.bloodPressure}
                                    onChange={(e) => setFormData({ ...formData, bloodPressure: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">SpO2 (%)</label>
                                <input
                                    type="number"
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all font-bold text-navy"
                                    placeholder="98"
                                    value={formData.oxygenLevel}
                                    onChange={(e) => setFormData({ ...formData, oxygenLevel: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Existing Medical Conditions / History</label>
                            <textarea
                                className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-purple-500 focus:ring-4 focus:ring-purple-50 transition-all font-medium text-navy text-sm resize-none"
                                rows={2}
                                placeholder="e.g. Diabetes, Hypertension, Asthma..."
                                value={formData.existingConditions}
                                onChange={(e) => setFormData({ ...formData, existingConditions: e.target.value })}
                            />
                        </div>
                    </div>

                    {/* 3. Clinical Symptoms */}
                    <div className="bg-white rounded-3xl border border-gray-100 p-6 md:p-8 shadow-sm">
                        <h3 className="text-sm font-bold text-navy border-b border-gray-50 pb-4 mb-6 flex items-center gap-2">
                            <span className="w-6 h-6 bg-red-100 text-red-600 rounded-full flex items-center justify-center text-xs">3</span>
                            Symptoms & Severity
                        </h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Observed Symptoms (Select all that apply)</label>
                                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                                    {symptomsList.map(s => (
                                        <button
                                            type="button"
                                            key={s}
                                            onClick={() => handleSymptomToggle(s)}
                                            className={`p-3 rounded-xl border-2 text-left transition-all ${formData.symptoms.includes(s) ? 'border-red-500 bg-red-50 text-red-600 shadow-sm' : 'border-gray-50 text-gray-400 hover:bg-gray-50'}`}
                                        >
                                            <span className="font-bold text-xs">{s}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Duration of Symptoms (Days)</label>
                                    <input
                                        required
                                        type="number"
                                        className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-bold text-navy"
                                        placeholder="e.g. 3"
                                        value={formData.duration}
                                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Severity Level</label>
                                    <div className="grid grid-cols-3 gap-2">
                                        {['Mild', 'Moderate', 'Severe'].map(sev => (
                                            <button
                                                type="button"
                                                key={sev}
                                                onClick={() => setFormData({ ...formData, severity: sev })}
                                                className={`p-3 rounded-xl border-2 text-xs font-bold transition-all ${formData.severity === sev ? sev === 'Severe' ? 'border-red-500 bg-red-50 text-red-600' : sev === 'Moderate' ? 'border-orange-400 bg-orange-50 text-orange-600' : 'border-green-500 bg-green-50 text-green-600' : 'border-gray-50 text-gray-400'}`}
                                            >
                                                {sev}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Additional Notes / Observations</label>
                                <textarea
                                    className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 transition-all font-medium text-navy text-sm resize-none"
                                    rows={3}
                                    placeholder="Enter any other relevant details..."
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
                            <span>Submit Final Report</span>
                        </button>
                    </div>

                </form>
            </div>
        </AshaLayout>
    );
}
