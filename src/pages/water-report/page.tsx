import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import CommunityLayout from '../../components/layout/CommunityLayout';

function generateWaterReportText(formData: any): string {
  const lines = [
    '=== WATER QUALITY REPORT ===',
    `Date: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}`,
    `Time: ${new Date().toLocaleTimeString('en-IN')}`,
    '',
    '--- WATER SOURCE DETAILS ---',
    `Source Type       : ${formData.sourceType || 'N/A'}`,
    `Location          : ${formData.location || 'N/A'}`,
    `Date Observed     : ${formData.dateObserved || 'N/A'}`,
    '',
    '--- QUALITY INDICATORS ---',
    `Turbidity         : ${formData.turbidity || 'N/A'}`,
    `Unusual Odor      : ${formData.unusualOdor || 'N/A'}`,
    `Color Change      : ${formData.colorChange || 'N/A'}`,
    `Unusual Taste     : ${formData.unusualTaste || 'N/A'}`,
    `Visible Contamination: ${formData.visibleContamination || 'N/A'}`,
    '',
    '--- HEALTH IMPACT ---',
    `Illness Observed  : ${formData.illnessObserved || 'N/A'}`,
    `Illness Symptoms  : ${formData.illnessSymptoms || 'None reported'}`,
    '',
    '--- ADDITIONAL NOTES ---',
    formData.description || 'None',
    '',
    '--- DISCLAIMER ---',
    'This report has been submitted to local health authorities.',
    'Water quality experts will investigate the reported source.',
    '',
    'Smart Community Health Surveillance System',
    'Government of India Initiative',
  ];
  return lines.join('\n');
}

function downloadReport(formData: any) {
  const text = generateWaterReportText(formData);
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `WaterReport_${new Date().toISOString().split('T')[0]}.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function WaterReportPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    sourceType: user?.profile?.waterSource || '',
    location: `${user?.profile?.village || ''}, ${user?.profile?.district || ''}`.replace(/^,\s*|,\s*$/g, '') || '',
    turbidity: 'Clear',
    unusualOdor: 'No',
    colorChange: 'No',
    unusualTaste: 'No',
    visibleContamination: 'No',
    illnessObserved: 'No',
    illnessSymptoms: '',
    dateObserved: new Date().toISOString().split('T')[0],
    description: '',
  });

  const waterSources = ['Piped Water', 'Well', 'Handpump', 'River / Lake', 'Pond', 'Tank', 'Tanker', 'Other'];
  const turbidityLevels = [
    { value: 'Clear', color: 'bg-blue-100 text-blue-700', icon: 'ri-drop-line' },
    { value: 'Slightly Cloudy', color: 'bg-cyan-100 text-cyan-700', icon: 'ri-drop-line' },
    { value: 'Cloudy', color: 'bg-gray-200 text-gray-700', icon: 'ri-drop-line' },
    { value: 'Muddy / Very Dirty', color: 'bg-amber-100 text-amber-700', icon: 'ri-drop-line' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setLoading(false);
    setSuccess(true);
  };

  const resetForm = () => {
    setSuccess(false);
    setFormData({
      sourceType: '', location: '', turbidity: 'Clear', unusualOdor: 'No',
      colorChange: 'No', unusualTaste: 'No', visibleContamination: 'No',
      illnessObserved: 'No', illnessSymptoms: '', dateObserved: new Date().toISOString().split('T')[0], description: '',
    });
  };

  if (success) {
    return (
      <CommunityLayout>
        <div className="bg-gradient-to-br from-slate-50 to-teal-50 flex items-center justify-center p-4 min-h-full rounded-2xl">
          <div className="max-w-lg w-full bg-white rounded-3xl shadow-2xl shadow-teal-100 p-8 text-center border border-teal-100">
            <div className="w-20 h-20 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-teal-200">
              <i className="ri-check-double-line text-4xl text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Water Issue Reported!</h2>
            <p className="text-gray-500 text-sm mb-6 leading-relaxed">
              Your report has been logged and health officials have been notified. Water quality experts will investigate the reported source.
            </p>

            {/* Summary Card */}
            <div className="bg-gray-50 rounded-2xl p-5 text-left mb-6 border border-gray-100 space-y-2.5">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Source Type</span>
                <span className="font-semibold text-gray-800">{formData.sourceType || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Location</span>
                <span className="font-semibold text-gray-800 text-right max-w-[200px]">{formData.location || 'N/A'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Turbidity</span>
                <span className="font-semibold text-gray-800">{formData.turbidity}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Illness Observed</span>
                <span className={`font-bold text-sm px-2 py-0.5 rounded-full ${formData.illnessObserved === 'Yes' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  {formData.illnessObserved}
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => downloadReport(formData)}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold hover:shadow-lg hover:shadow-teal-200 transition-all"
              >
                <i className="ri-download-2-line text-lg" />
                Download Report
              </button>
              <button
                onClick={resetForm}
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
      <div className="bg-gradient-to-br from-slate-50 to-teal-50 flex flex-col min-h-full rounded-2xl">
        {/* Header */}
        <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10">
          <div className="max-w-2xl mx-auto px-6 py-4 flex items-center justify-between">
            <button onClick={() => navigate('/community/dashboard')} className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors">
              <i className="ri-arrow-left-line text-xl" />
              <span className="text-sm font-medium">Dashboard</span>
            </button>
            <div className="text-center">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Water Quality Report</p>
            </div>
            <div className="w-24" />
          </div>
        </header>

        <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center">
                <i className="ri-drop-line text-white text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Report Water Issue</h1>
                <p className="text-xs text-gray-400">Help protect your community's water supply</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section 1: Source Details */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs font-black">1</span>
                Water Source Details
              </h2>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Source Type <span className="text-red-400">*</span></label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {waterSources.map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFormData({ ...formData, sourceType: s })}
                      className={`py-2.5 px-3 rounded-xl border-2 text-xs font-semibold transition-all ${formData.sourceType === s ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-100 text-gray-500 hover:border-gray-200'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Location <span className="text-red-400">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.location}
                    onChange={e => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Village, District"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Date Observed <span className="text-red-400">*</span></label>
                  <input
                    type="date"
                    required
                    value={formData.dateObserved}
                    onChange={e => setFormData({ ...formData, dateObserved: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Quality Indicators */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs font-black">2</span>
                Water Quality Indicators
              </h2>

              {/* Turbidity */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Turbidity / Clarity <span className="text-red-400">*</span></label>
                <div className="grid grid-cols-2 gap-2">
                  {turbidityLevels.map(t => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, turbidity: t.value })}
                      className={`py-3 px-4 rounded-xl border-2 text-xs font-semibold transition-all text-left flex items-center gap-2 ${formData.turbidity === t.value ? 'border-teal-500 bg-teal-50 text-teal-700' : 'border-gray-100 text-gray-500 hover:border-gray-200'}`}
                    >
                      <span className={`w-3 h-3 rounded-full flex-shrink-0 ${t.color.split(' ')[0]}`} />
                      {t.value}
                    </button>
                  ))}
                </div>
              </div>

              {/* Yes/No toggles */}
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { key: 'unusualOdor', label: 'Unusual Odor?', icon: 'ri-nose-line' },
                  { key: 'colorChange', label: 'Color Change?', icon: 'ri-palette-line' },
                  { key: 'unusualTaste', label: 'Unusual Taste?', icon: 'ri-restaurant-line' },
                  { key: 'visibleContamination', label: 'Visible Contamination?', icon: 'ri-alert-line' },
                ].map(q => (
                  <div key={q.key}>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                      <i className={`${q.icon} text-teal-500`} />
                      {q.label}
                    </label>
                    <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
                      {['Yes', 'No'].map(v => (
                        <button
                          key={v}
                          type="button"
                          onClick={() => setFormData({ ...formData, [q.key]: v })}
                          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${(formData as any)[q.key] === v ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400'}`}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Health Impact */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs font-black">3</span>
                Health Impact
              </h2>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Any illness symptoms observed in community?
                </label>
                <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100">
                  {['Yes', 'No'].map(v => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setFormData({ ...formData, illnessObserved: v })}
                      className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${formData.illnessObserved === v ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400'}`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              {formData.illnessObserved === 'Yes' && (
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Describe illness symptoms observed</label>
                  <textarea
                    value={formData.illnessSymptoms}
                    onChange={e => setFormData({ ...formData, illnessSymptoms: e.target.value })}
                    placeholder="e.g. Diarrhea, vomiting, stomach pain reported by multiple households..."
                    rows={3}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                  />
                </div>
              )}
            </div>

            {/* Section 4: Additional Info */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6 space-y-5">
              <h2 className="text-base font-bold text-gray-800 flex items-center gap-2">
                <span className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs font-black">4</span>
                Additional Information
              </h2>

              {/* Image Upload */}
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Upload Photo (Optional)</label>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-6 text-center hover:border-teal-300 transition-all cursor-pointer group">
                  <i className="ri-image-add-line text-3xl text-gray-300 group-hover:text-teal-400 mb-2 block transition-colors" />
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-gray-600 transition-colors">Click to capture or upload photo</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Additional Notes</label>
                <textarea
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm outline-none focus:bg-white focus:border-teal-400 focus:ring-2 focus:ring-teal-100 transition-all resize-none"
                  placeholder="Describe any other issues like floating particles, broken pipes, proximity to sewage, etc."
                  rows={3}
                />
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
              <div className="flex items-start gap-3">
                <i className="ri-information-line text-amber-500 mt-0.5 flex-shrink-0" />
                <p className="text-xs text-amber-700 leading-relaxed font-medium">
                  Please follow local advisories regarding water consumption. Experts will investigate the water source after your report is received.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !formData.sourceType}
              className="w-full py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-bold shadow-lg shadow-teal-200 hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-loader-4-line animate-spin" /> Submitting Report...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <i className="ri-send-plane-line" /> Submit Water Quality Report
                </span>
              )}
            </button>
          </form>
        </div>
      </div>
    </CommunityLayout>
  );
}
