import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CommunityLayout from '../../components/layout/CommunityLayout';

const TOTAL_STEPS = 8;

function generateReportText(formData: any): string {
  const lines = [
    '=== HEALTH SYMPTOM REPORT ===',
    `Date: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`,
    `Time: ${new Date().toLocaleTimeString('en-IN')}`,
    '',
    '--- PATIENT INFORMATION ---',
    `Name / Patient ID : ${formData.patientName || 'N/A'}`,
    `Age               : ${formData.age || 'N/A'}`,
    `Gender            : ${formData.gender || 'N/A'}`,
    `Affected Person   : ${formData.affectedWho || 'N/A'}`,
    `Location          : ${formData.location || 'N/A'}`,
    '',
    '--- SYMPTOMS ---',
    `Symptoms          : ${formData.symptoms.join(', ') || 'None selected'}`,
    `Other Symptoms    : ${formData.otherSymptom || 'None'}`,
    `Duration          : ${formData.duration || 'N/A'}`,
    `Severity          : ${formData.severity || 'N/A'}`,
    '',
    '--- WATER SOURCE ANALYSIS ---',
    `Drinking Source   : ${formData.waterSource || 'N/A'}`,
    `Source Location   : ${formData.sourceLocation || 'N/A'}`,
    `Others Sick       : ${formData.othersSick || 'N/A'}`,
    '',
    '--- ENVIRONMENTAL FACTORS ---',
    `Open Drainage     : ${formData.openDrainage || 'N/A'}`,
    `Heavy Rainfall    : ${formData.heavyRainfall || 'N/A'}`,
    `Recent Travel     : ${formData.recentTravel || 'N/A'}`,
    '',
    '--- ADDITIONAL NOTES ---',
    formData.notes || 'None',
    '',
    '--- DISCLAIMER ---',
    'This report has been submitted to local health authorities.',
    'An ASHA worker or health official may contact you for verification.',
    '',
    'Smart Community Health Surveillance System',
    'Government of India Initiative',
  ];
  return lines.join('\n');
}

function downloadReport(formData: any) {
  const text = generateReportText(formData);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `HealthReport_${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function ReportSymptomsPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: '',
    affectedWho: '',
    symptoms: [] as string[],
    otherSymptom: '',
    duration: '',
    severity: 'Moderate',
    // New Water Fields
    waterSource: '',
    sourceLocation: '',
    othersSick: '',
    waterPhoto: null as File | null,
    // Environment
    openDrainage: '',
    heavyRainfall: '',
    recentTravel: '',
    notes: '',
    location: `${user?.profile?.village || ''}, ${user?.profile?.district || ''}, ${user?.profile?.state || ''}`.replace(/^,\s*|,\s*$/g, '') || '',
  });

  const symptomsList = [
    { id: 'Diarrhea', icon: 'ri-drop-line', color: 'text-blue-500' },
    { id: 'Vomiting', icon: 'ri-flask-line', color: 'text-purple-500' },
    { id: 'Fever', icon: 'ri-temp-hot-line', color: 'text-red-500' },
    { id: 'Dehydration', icon: 'ri-water-flash-line', color: 'text-cyan-500' },
    { id: 'Abdominal Pain', icon: 'ri-heart-pulse-line', color: 'text-pink-500' },
    { id: 'Skin Infection', icon: 'ri-shield-cross-line', color: 'text-orange-500' },
    { id: 'Headache', icon: 'ri-mental-health-line', color: 'text-indigo-500' },
    { id: 'Fatigue', icon: 'ri-zzz-line', color: 'text-gray-500' },
  ];

  const handleSymptomToggle = (id: string) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(id)
        ? prev.symptoms.filter(s => s !== id)
        : [...prev.symptoms, id],
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, waterPhoto: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSuccess(true);
  };

  const stepLabels = ['Patient', 'Symptoms', 'Duration', 'Severity', 'Water Source', 'Environment', 'Notes', 'Review'];

  if (success) {
    return (
      <CommunityLayout>
        <div className="bg-gradient-to-br from-slate-50 to-green-50 flex items-center justify-center p-4 min-h-full rounded-2xl">
          <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl shadow-green-100 p-8 text-center border border-green-100 animate-fadeIn">
            {/* Success Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-200">
              <i className="ri-check-double-line text-4xl text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Submitted Successfully!</h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Your health report has been securely forwarded to local health authorities. An ASHA worker may contact you for follow-up.
            </p>

            {/* Report Summary Card */}
            <div className="bg-gray-50 rounded-2xl p-5 text-left mb-6 border border-gray-100 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Patient</span>
                <span className="font-semibold text-gray-800">{formData.patientName || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Symptoms</span>
                <span className="font-semibold text-gray-800 text-right max-w-[200px]">{formData.symptoms.join(', ') || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Water Source</span>
                <span className="font-semibold text-gray-800">{formData.waterSource || 'Not Reported'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Severity</span>
                <span className={`font-bold text-sm px-2 py-0.5 rounded-full ${formData.severity === 'Severe' ? 'bg-red-100 text-red-700' : formData.severity === 'Moderate' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                  {formData.severity}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => downloadReport(formData)}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-200 transition-all"
              >
                <i className="ri-download-2-line text-lg" />
                Download Report
              </button>
              <button
                onClick={() => { setSuccess(false); setStep(1); setFormData({ patientName: '', age: '', gender: '', affectedWho: '', symptoms: [], otherSymptom: '', duration: '', severity: 'Moderate', waterSource: '', sourceLocation: '', othersSick: '', waterPhoto: null, openDrainage: '', heavyRainfall: '', recentTravel: '', notes: '', location: '' }); }}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-white border-2 border-gray-200 text-gray-700 rounded-xl font-semibold hover:border-teal-300 transition-all"
              >
                <i className="ri-add-line text-lg" />
                Submit New Report
              </button>
              <button
                onClick={() => navigate('/community/dashboard')}
                className="w-full py-3 text-gray-400 hover:text-gray-600 text-sm font-medium transition-colors"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      </CommunityLayout>
    );
  }

  return (
    <CommunityLayout>
      <div className="bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col min-h-full rounded-2xl">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
            <button onClick={() => step > 1 ? setStep(step - 1) : navigate('/community/dashboard')} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors">
              <i className="ri-arrow-left-line text-xl" />
              <span className="text-sm font-medium">{step > 1 ? 'Back' : 'Dashboard'}</span>
            </button>
            <div className="text-center">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Report Symptoms</p>
              <p className="text-xs text-gray-300">Step {step} of {TOTAL_STEPS}</p>
            </div>
            <div className="w-20" />
          </div>
          {/* Progress Bar */}
          <div className="h-1 bg-gray-100">
            <div
              className="h-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500"
              style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
            />
          </div>
        </header>

        <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
          {/* Step Indicators */}
          <div className="flex items-center justify-between mb-8 px-2 overflow-x-auto pb-2">
            {stepLabels.map((label, i) => (
              <div key={i} className="flex flex-col items-center gap-1 min-w-[50px]">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${i + 1 < step ? 'bg-teal-500 text-white' : i + 1 === step ? 'bg-gradient-to-br from-teal-500 to-cyan-500 text-white ring-4 ring-teal-100' : 'bg-gray-100 text-gray-400'}`}>
                  {i + 1 < step ? <i className="ri-check-line" /> : i + 1}
                </div>
                <span className={`text-[9px] font-semibold whitespace-nowrap ${i + 1 === step ? 'text-teal-600' : 'text-gray-300'}`}>{label}</span>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-8 animate-fadeIn">
            {/* Step 1: Patient Information */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Patient Information</h2>
                  <p className="text-gray-400 text-sm mt-1">Tell us who is experiencing symptoms</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Full Name / Patient ID <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      value={formData.patientName}
                      onChange={e => setFormData({ ...formData, patientName: e.target.value })}
                      placeholder="e.g. Ramesh Kumar or Patient #1234"
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Age <span className="text-red-400">*</span></label>
                      <input
                        type="number"
                        min="0"
                        max="120"
                        value={formData.age}
                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                        placeholder="e.g. 35"
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Gender <span className="text-red-400">*</span></label>
                      <select
                        value={formData.gender}
                        onChange={e => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none"
                      >
                        <option value="">Select</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                        <option value="Prefer not to say">Prefer not to say</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Who is affected? <span className="text-red-400">*</span></label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Self', 'Family Member', 'Neighbor'].map(person => (
                        <button
                          key={person}
                          type="button"
                          onClick={() => setFormData({ ...formData, affectedWho: person })}
                          className={`py-3 px-3 rounded-xl border-2 text-sm font-semibold transition-all ${formData.affectedWho === person ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                        >
                          {person}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Location <span className="text-red-400">*</span></label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={e => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Village, District, State"
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>
                </div>

                <button
                  disabled={!formData.patientName || !formData.age || !formData.gender || !formData.affectedWho}
                  onClick={() => setStep(2)}
                  className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-teal-200 transition-all"
                >
                  Continue →
                </button>
              </div>
            )}

            {/* Step 2: Symptoms */}
            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Select Symptoms</h2>
                  <p className="text-gray-400 text-sm mt-1">Choose all that apply — select multiple</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {symptomsList.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSymptomToggle(s.id)}
                      className={`p-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${formData.symptoms.includes(s.id) ? 'border-teal-500 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${formData.symptoms.includes(s.id) ? 'bg-teal-500' : 'bg-gray-100'}`}>
                        <i className={`${s.icon} text-lg ${formData.symptoms.includes(s.id) ? 'text-white' : s.color}`} />
                      </div>
                      <span className={`text-sm font-semibold ${formData.symptoms.includes(s.id) ? 'text-teal-700' : 'text-gray-600'}`}>{s.id}</span>
                      {formData.symptoms.includes(s.id) && <i className="ri-check-line text-teal-500 ml-auto" />}
                    </button>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Other Symptoms</label>
                  <input
                    type="text"
                    value={formData.otherSymptom}
                    onChange={e => setFormData({ ...formData, otherSymptom: e.target.value })}
                    placeholder="Describe any other symptoms briefly"
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                  />
                </div>

                <button
                  disabled={formData.symptoms.length === 0 && !formData.otherSymptom}
                  onClick={() => setStep(3)}
                  className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-teal-200 transition-all"
                >
                  Continue →
                </button>
              </div>
            )}

            {/* Step 3: Duration */}
            {step === 3 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Duration of Symptoms</h2>
                  <p className="text-gray-400 text-sm mt-1">How long has the patient been experiencing these symptoms?</p>
                </div>

                <div className="space-y-3">
                  {[
                    { value: '<24 hours', label: 'Less than 24 hours', icon: 'ri-time-line', color: 'text-green-500' },
                    { value: '1–3 days', label: '1 to 3 days', icon: 'ri-calendar-line', color: 'text-yellow-500' },
                    { value: '>3 days', label: 'More than 3 days', icon: 'ri-calendar-2-line', color: 'text-red-500' },
                  ].map(d => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => { setFormData({ ...formData, duration: d.value }); setStep(4); }}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${formData.duration === d.value ? 'border-teal-500 bg-teal-50' : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${formData.duration === d.value ? 'bg-teal-500' : 'bg-gray-100'}`}>
                        <i className={`${d.icon} text-xl ${formData.duration === d.value ? 'text-white' : d.color}`} />
                      </div>
                      <div>
                        <p className={`font-bold text-sm ${formData.duration === d.value ? 'text-teal-700' : 'text-gray-700'}`}>{d.label}</p>
                        <p className="text-xs text-gray-400">{d.value}</p>
                      </div>
                      {formData.duration === d.value && <i className="ri-check-circle-fill text-teal-500 ml-auto text-xl" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 4: Severity */}
            {step === 4 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Severity Level</h2>
                  <p className="text-gray-400 text-sm mt-1">How severe are the symptoms?</p>
                </div>

                <div className="space-y-3">
                  {[
                    { value: 'Mild', desc: 'Manageable, no major discomfort', icon: 'ri-emotion-happy-line', color: 'text-green-500', bg: 'bg-green-50', border: 'border-green-200' },
                    { value: 'Moderate', desc: 'Significant discomfort, affecting daily activities', icon: 'ri-emotion-normal-line', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200' },
                    { value: 'Severe', desc: 'Urgent — needs immediate medical attention', icon: 'ri-emotion-unhappy-line', color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-200' },
                  ].map(s => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => { setFormData({ ...formData, severity: s.value }); setStep(5); }}
                      className={`w-full p-5 rounded-xl border-2 text-left transition-all flex items-center gap-4 ${formData.severity === s.value ? `${s.border} ${s.bg}` : 'border-gray-100 hover:border-gray-200'}`}
                    >
                      <i className={`${s.icon} text-3xl ${s.color}`} />
                      <div>
                        <p className="font-bold text-gray-800">{s.value}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{s.desc}</p>
                      </div>
                      {formData.severity === s.value && <i className="ri-check-circle-fill text-teal-500 ml-auto text-xl" />}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Water Source Analysis (NEW) */}
            {step === 5 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Water Source Analysis</h2>
                  <p className="text-gray-400 text-sm mt-1">Help us track potential water contamination</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Primary Drinking Water Source <span className="text-red-400">*</span></label>
                    <select
                      value={formData.waterSource}
                      onChange={e => setFormData({ ...formData, waterSource: e.target.value })}
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all appearance-none"
                    >
                      <option value="">Select Source...</option>
                      <option value="Municipal Pipeline">Municipal Pipeline / Tap Water</option>
                      <option value="Community Well">Community Well</option>
                      <option value="Handpump">Handpump / Borewell</option>
                      <option value="River/Pond">River / Pond / Lake</option>
                      <option value="Tanker">Water Tanker Supply</option>
                      <option value="Other">Other Source</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Location of Water Source</label>
                    <input
                      type="text"
                      value={formData.sourceLocation}
                      onChange={e => setFormData({ ...formData, sourceLocation: e.target.value })}
                      placeholder="e.g. Near Main Market, Block A Pumping Station"
                      className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Are others using this source sick? <span className="text-red-400">*</span></label>
                    <div className="grid grid-cols-2 gap-3">
                      {['Yes', 'No', 'Not Sure'].map(opt => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setFormData({ ...formData, othersSick: opt })}
                          className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all ${formData.othersSick === opt ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Upload Photo of Water Source (Optional)</label>
                    <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center hover:bg-gray-50 transition-colors relative cursor-pointer">
                      <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" />
                      <div className="pointer-events-none">
                        <i className="ri-image-add-line text-2xl text-gray-400 mb-2"></i>
                        <p className="text-xs text-gray-500 font-medium">Tap to take a photo or upload</p>
                        {formData.waterPhoto && <p className="text-xs text-teal-500 font-bold mt-2">✓ {formData.waterPhoto.name}</p>}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(4)} className="px-6 py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all">Back</button>
                  <button
                    disabled={!formData.waterSource || !formData.othersSick}
                    onClick={() => setStep(6)}
                    className="flex-1 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-teal-200 transition-all"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 6: Environmental Factors */}
            {step === 6 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Environmental Factors</h2>
                  <p className="text-gray-400 text-sm mt-1">These help identify potential outbreak causes</p>
                </div>

                <div className="space-y-5">
                  {[
                    { key: 'openDrainage', label: 'Open drainage nearby?', icon: 'ri-water-flash-line' },
                    { key: 'heavyRainfall', label: 'Recent heavy rainfall?', icon: 'ri-rainy-line' },
                    { key: 'recentTravel', label: 'Recent travel in last 14 days?', icon: 'ri-road-map-line' },
                  ].map(q => (
                    <div key={q.key}>
                      <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                        <i className={`${q.icon} text-teal-500`} />
                        {q.label}
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {['Yes', 'No'].map(v => (
                          <button
                            key={v}
                            type="button"
                            onClick={() => setFormData({ ...formData, [q.key]: v })}
                            className={`py-3 rounded-xl border-2 font-semibold text-sm transition-all ${(formData as any)[q.key] === v ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-100 text-gray-400 hover:border-gray-200'}`}
                          >
                            {v}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(5)} className="px-6 py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all">Back</button>
                  <button
                    disabled={!formData.openDrainage || !formData.heavyRainfall || !formData.recentTravel}
                    onClick={() => setStep(7)}
                    className="flex-1 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-teal-200 transition-all"
                  >
                    Continue →
                  </button>
                </div>
              </div>
            )}

            {/* Step 7: Additional Notes */}
            {step === 7 && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Additional Notes</h2>
                  <p className="text-gray-400 text-sm mt-1">Any other information that may help health officials</p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Notes (Optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={e => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="e.g. Multiple family members affected, visited a local event recently, noticed similar symptoms in neighbors..."
                    rows={5}
                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                  />
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(6)} className="px-6 py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all">Back</button>
                  <button
                    onClick={() => setStep(8)}
                    className="flex-1 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold hover:shadow-lg hover:shadow-teal-200 transition-all"
                  >
                    Review Report →
                  </button>
                </div>
              </div>
            )}

            {/* Step 8: Review & Submit */}
            {step === 8 && (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Review & Submit</h2>
                  <p className="text-gray-400 text-sm mt-1">Confirm all details before submitting</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-5 space-y-3 border border-gray-100">
                  {[
                    { label: 'Patient Name', value: formData.patientName },
                    { label: 'Age / Gender', value: `${formData.age} yrs, ${formData.gender}` },
                    { label: 'Affected Person', value: formData.affectedWho },
                    { label: 'Location', value: formData.location },
                    { label: 'Symptoms', value: [...formData.symptoms, formData.otherSymptom].filter(Boolean).join(', ') },
                    { label: 'Duration', value: formData.duration },
                    { label: 'Severity', value: formData.severity },
                    { label: 'Water Source', value: `${formData.waterSource} (${formData.sourceLocation || 'No loc'})` },
                    { label: 'Others Sick?', value: formData.othersSick },
                    { label: 'Open Drainage', value: formData.openDrainage },
                    { label: 'Heavy Rainfall', value: formData.heavyRainfall },
                    { label: 'Recent Travel', value: formData.recentTravel },
                  ].map(row => (
                    <div key={row.label} className="flex justify-between items-start text-sm gap-4">
                      <span className="text-gray-400 flex-shrink-0">{row.label}</span>
                      <span className="font-semibold text-gray-800 text-right">{row.value || '—'}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-amber-50 border border-amber-100 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <i className="ri-information-line text-amber-500 mt-0.5 flex-shrink-0" />
                    <p className="text-xs text-amber-700 leading-relaxed font-medium">
                      By submitting, I confirm the information provided is accurate. I understand that authorities may follow up for public health verification.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(7)} className="px-6 py-4 bg-gray-100 text-gray-500 rounded-xl font-bold hover:bg-gray-200 transition-all">Back</button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-1 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold shadow-lg shadow-teal-200 hover:shadow-xl transition-all disabled:opacity-60"
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-loader-4-line animate-spin" /> Submitting...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-send-plane-line" /> Submit Official Report
                      </span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </CommunityLayout>
  );
}
