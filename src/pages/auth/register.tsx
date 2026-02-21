import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

// ─── Types ────────────────────────────────────────────────────────────────────
type RoleId = 'citizen' | 'asha' | 'doctor' | 'district' | 'state';

interface RoleOption {
  id: RoleId;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  bg: string;
  border: string;
}

interface FormState {
  // Personal
  fullName: string;
  gender: string;
  dob: string;
  mobile: string;
  otpSent: boolean;
  otp: string;
  email: string;
  password: string;
  confirmPassword: string;
  // Address
  state: string;
  district: string;
  block: string;
  village: string;
  street: string;
  // Citizen-specific
  aadhaar: string;
  familyMembers: string;
  waterSource: string;
  // ASHA-specific
  ashaId: string;
  subCenter: string;
  phc: string;
  experience: string;
  assignedVillages: string;
  idProofFile: File | null;
  // Doctor-specific
  medRegNo: string;
  specialization: string;
  hospitalName: string;
  designation: string;
  licenseFile: File | null;
  // District/State-specific
  employeeId: string;
  deptDesignation: string;
  department: string;
  officeAddress: string;
  govIdFile: File | null;
  // Common
  terms: boolean;
}

// ─── Constants ────────────────────────────────────────────────────────────────
const ROLES: RoleOption[] = [
  {
    id: 'citizen',
    title: 'Citizen / Community Member',
    subtitle: 'Community Reporting',
    description: 'Report symptoms, water issues, and access public health advisories in your area.',
    icon: 'ri-community-line',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-500',
  },
  {
    id: 'asha',
    title: 'ASHA Worker',
    subtitle: 'Field Health Worker',
    description: 'Conduct field surveys, log village health data, and relay information to PHCs.',
    icon: 'ri-nurse-line',
    color: 'text-purple-600',
    bg: 'bg-purple-50',
    border: 'border-purple-500',
  },
  {
    id: 'doctor',
    title: 'Medical Officer / Doctor',
    subtitle: 'Clinical Oversight',
    description: 'Validate clinical reports, issue advisories, and oversee PHC-level health activities.',
    icon: 'ri-stethoscope-line',
    color: 'text-teal-600',
    bg: 'bg-teal-50',
    border: 'border-teal-500',
  },
  {
    id: 'district',
    title: 'District Health Officer',
    subtitle: 'District Administration',
    description: 'Monitor district indicators, coordinate interventions, and manage PHC networks.',
    icon: 'ri-government-line',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
    border: 'border-amber-500',
  },
  {
    id: 'state',
    title: 'State Health Authority',
    subtitle: 'State Administration',
    description: 'State-wide surveillance, policy decisions, and cross-district coordination.',
    icon: 'ri-building-4-line',
    color: 'text-red-600',
    bg: 'bg-red-50',
    border: 'border-red-500',
  },
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const WATER_SOURCES = ['Borewell / Tubewell', 'Open Well', 'River / Stream', 'Piped Water Supply', 'Rainwater Harvesting', 'Tanker Supply', 'Pond / Lake'];
const SPECIALIZATIONS = ['General Medicine', 'Pediatrics', 'Obstetrics & Gynecology', 'Community Medicine', 'Preventive Medicine', 'Public Health', 'Epidemiology', 'Other'];

const EMPTY_FORM: FormState = {
  fullName: '', gender: '', dob: '', mobile: '', otpSent: false, otp: '',
  email: '', password: '', confirmPassword: '',
  state: '', district: '', block: '', village: '', street: '',
  aadhaar: '', familyMembers: '', waterSource: '',
  ashaId: '', subCenter: '', phc: '', experience: '', assignedVillages: '', idProofFile: null,
  medRegNo: '', specialization: '', hospitalName: '', designation: '', licenseFile: null,
  employeeId: '', deptDesignation: '', department: '', officeAddress: '', govIdFile: null,
  terms: false,
};

// ─── Password strength ────────────────────────────────────────────────────────
function pwStrength(pw: string): { score: number; label: string; color: string; pct: number } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const map = [
    { label: '', color: '#e5e7eb', pct: 0 },
    { label: 'Weak', color: '#ef4444', pct: 25 },
    { label: 'Fair', color: '#f97316', pct: 50 },
    { label: 'Good', color: '#eab308', pct: 75 },
    { label: 'Strong', color: '#22c55e', pct: 100 },
  ];
  return { score: s, ...map[s] };
}

// ─── Aadhaar masking ──────────────────────────────────────────────────────────
function maskAadhaar(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 12);
  const groups = [];
  for (let i = 0; i < digits.length; i += 4) groups.push(digits.slice(i, i + 4));
  return groups.join('-');
}

// ════════════════════════════════════════════════════════════════════════════
export default function RegisterPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<1 | 2>(1);
  const [selectedRole, setSelectedRole] = useState<RoleId | null>(null);
  const [form, setForm] = useState<FormState>({ ...EMPTY_FORM });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [otpLoading, setOtpLoading] = useState(false);

  const idProofRef = useRef<HTMLInputElement>(null);
  const licenseRef = useRef<HTMLInputElement>(null);
  const govIdRef = useRef<HTMLInputElement>(null);

  const set = (k: keyof FormState, v: any) => setForm(p => ({ ...p, [k]: v }));
  const pw = pwStrength(form.password);
  const role = ROLES.find(r => r.id === selectedRole);

  // ── OTP simulation ──────────────────────────────────────────────────────
  const sendOtp = async () => {
    if (!/^\d{10}$/.test(form.mobile)) {
      setErrors(e => ({ ...e, mobile: 'Enter a valid 10-digit mobile number.' }));
      return;
    }
    setOtpLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    set('otpSent', true);
    setOtpLoading(false);
    setErrors(e => { const n = { ...e }; delete n.mobile; return n; });
  };

  // ── Validation ──────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required.';
    if (!form.gender) e.gender = 'Gender is required.';
    if (!form.dob) e.dob = 'Date of birth is required.';
    if (!/^\d{10}$/.test(form.mobile)) e.mobile = 'Enter a valid 10-digit mobile number.';
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.';
    if (form.password.length < 8) e.password = 'Password must be at least 8 characters.';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match.';
    if (!form.state) e.state = 'State is required.';

    if (selectedRole === 'citizen') {
      if (!form.district) e.district = 'District is required.';
      if (!form.waterSource) e.waterSource = 'Water source is required.';
    }
    if (selectedRole === 'asha') {
      if (!form.ashaId.trim()) e.ashaId = 'ASHA Worker ID is required.';
      if (!form.phc.trim()) e.phc = 'PHC name is required.';
      if (!form.district) e.district = 'District is required.';
    }
    if (selectedRole === 'doctor') {
      if (!form.medRegNo.trim()) e.medRegNo = 'Medical Registration Number is required.';
      if (!form.hospitalName.trim()) e.hospitalName = 'Hospital / PHC name is required.';
      if (!form.district) e.district = 'District is required.';
    }
    if (selectedRole === 'district' || selectedRole === 'state') {
      if (!form.employeeId.trim()) e.employeeId = 'Employee ID is required.';
      if (!form.deptDesignation.trim()) e.deptDesignation = 'Designation is required.';
    }
    if (!form.terms) e.terms = 'You must accept the terms and conditions.';

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // ── Submit ──────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 2000));
    setLoading(false);
    setSuccess(true);
    setTimeout(() => navigate('/auth/login'), 3500);
  };

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const inputCls = (err?: string) =>
    `w-full px-4 py-3 bg-slate-50 border-2 rounded-xl text-sm font-medium text-slate-800
     focus:outline-none focus:ring-2 transition-all
     ${err ? 'border-red-400 focus:ring-red-100' : 'border-slate-200 focus:border-[#003366] focus:ring-[#003366]/10'}`;

  const selectCls = (err?: string) => inputCls(err) + ' appearance-none cursor-pointer';

  const SectionHead = ({ icon, title, tip }: { icon: string; title: string; tip?: string }) => (
    <div className="flex items-center gap-3 pb-3 border-b-2 border-slate-100 mb-4">
      <div className="w-9 h-9 rounded-xl bg-[#003366]/10 flex items-center justify-center text-[#003366]">
        <i className={`${icon} text-lg`}></i>
      </div>
      <div>
        <h3 className="font-black text-slate-800 text-sm uppercase tracking-widest">{title}</h3>
        {tip && <p className="text-[10px] text-slate-400 mt-0.5">{tip}</p>}
      </div>
    </div>
  );

  const Label = ({ text, required }: { text: string; required?: boolean }) => (
    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
      {text}{required && <span className="text-red-500 ml-0.5">*</span>}
    </label>
  );

  const ErrMsg = ({ msg }: { msg?: string }) =>
    msg ? <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><i className="ri-error-warning-fill"></i>{msg}</p> : null;

  const FileUpload = ({
    label, hint, inputRef, file, onChange,
  }: {
    label: string; hint: string;
    inputRef: React.RefObject<HTMLInputElement>;
    file: File | null;
    onChange: (f: File | null) => void;
  }) => (
    <div>
      <Label text={label} />
      <div
        onClick={() => inputRef.current?.click()}
        className="cursor-pointer border-2 border-dashed border-slate-200 rounded-xl p-5 text-center hover:border-[#003366] hover:bg-slate-50 transition-all"
      >
        {file ? (
          <div className="flex items-center justify-center gap-3">
            <i className="ri-file-check-fill text-2xl text-green-500"></i>
            <div className="text-left">
              <p className="text-sm font-bold text-slate-800">{file.name}</p>
              <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
            </div>
            <button type="button" onClick={(ev) => { ev.stopPropagation(); onChange(null); }}
              className="ml-auto text-slate-400 hover:text-red-500"><i className="ri-close-line"></i></button>
          </div>
        ) : (
          <>
            <i className="ri-upload-cloud-2-fill text-3xl text-slate-300 mb-2 block"></i>
            <p className="text-sm font-semibold text-slate-500">Click to upload</p>
            <p className="text-[11px] text-slate-400 mt-0.5">{hint}</p>
          </>
        )}
      </div>
      <input ref={inputRef} type="file" className="hidden" accept=".pdf,.jpg,.jpeg,.png"
        onChange={e => onChange(e.target.files?.[0] ?? null)} />
    </div>
  );

  // ─── SUCCESS SCREEN ───────────────────────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#003366] to-[#004aad] p-6">
        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-green-50 border-4 border-green-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-4xl text-green-500"></i>
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Registration Submitted!</h2>
          <p className="text-slate-500 text-sm mb-4">
            Your registration as <span className="font-bold text-[#003366]">{role?.title}</span> has been received.
            Our team will verify your details within <strong>24–48 hours</strong>.
          </p>
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 text-left text-xs text-amber-700 mb-6">
            <i className="ri-information-fill mr-1"></i>
            A confirmation will be sent to <strong>{form.email || form.mobile}</strong>. Please check your inbox.
          </div>
          <div className="flex items-center justify-center gap-2 text-[#003366] text-sm font-semibold">
            <i className="ri-loader-4-line animate-spin"></i> Redirecting to Sign In…
          </div>
        </div>
      </div>
    );
  }

  // ─── MAIN LAYOUT ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen flex bg-gray-50">

      {/* ── Left Panel ──────────────────────────────────────────────────── */}
      <div className="hidden lg:flex lg:w-[38%] flex-col relative overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900&q=85&fit=crop"
          alt="Healthcare registration"
          className="absolute inset-0 w-full h-full object-cover object-center"
          onError={e => { (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=900&q=85&fit=crop'; }}
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,rgba(0,31,91,0.92) 0%,rgba(0,74,173,0.84) 60%,rgba(0,31,91,0.95) 100%)' }} />
        <div className="relative z-10 flex items-center gap-3 px-8 pt-8 pb-4 border-b border-white/10">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="w-10 h-10 invert" />
          <div>
            <p className="text-white font-bold text-sm leading-tight">Government of India</p>
            <p className="text-blue-300 text-[11px]">Ministry of Health & Family Welfare</p>
          </div>
          <div className="ml-auto px-2 py-1 bg-[#ffcc00]/20 border border-[#ffcc00]/40 rounded text-[#ffcc00] text-[10px] font-bold tracking-wide">OFFICIAL</div>
        </div>
        <div className="relative z-10 flex-1 flex flex-col justify-center px-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 border border-white/20 rounded-full text-white text-[11px] font-bold mb-6 w-fit">
            <i className="ri-user-add-line"></i> New User Registration Portal
          </div>
          <h1 className="text-3xl font-black text-white leading-tight mb-3">
            Smart Health<br />
            <span style={{ color: '#ffcc00' }}>Assistance</span> &<br />
            Early Detection
          </h1>
          <p className="text-blue-200 text-sm leading-relaxed mb-8 max-w-xs">
            Join India's AI-powered community health surveillance system. Register based on your role to access a tailored dashboard.
          </p>
          <div className="space-y-3">
            {ROLES.map(r => (
              <div key={r.id}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all
                  ${selectedRole === r.id
                    ? 'bg-white/20 border-white/40'
                    : 'bg-white/5 border-white/10'}`
                }>
                <i className={`${r.icon} text-lg text-white`}></i>
                <div>
                  <p className="text-white text-xs font-bold leading-tight">{r.title}</p>
                  <p className="text-blue-300 text-[10px]">{r.subtitle}</p>
                </div>
                {selectedRole === r.id && <i className="ri-check-line ml-auto text-[#ffcc00]"></i>}
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 px-8 py-5 border-t border-white/10">
          <p className="text-blue-300 text-[10px] text-center">Secured under IT Act 2000 · Data protected by MoHFW</p>
        </div>
      </div>

      {/* ── Right Panel ─────────────────────────────────────────────────── */}
      <div className="w-full lg:w-[62%] flex flex-col overflow-y-auto">

        {/* Mobile top bar */}
        <div className="lg:hidden flex items-center gap-3 px-5 py-4 bg-[#003366] text-white flex-shrink-0">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg" alt="Emblem" className="w-7 h-7 invert" />
          <div>
            <p className="font-bold text-sm">Smart Health Registration</p>
            <p className="text-blue-200 text-[10px]">Ministry of Health & Family Welfare</p>
          </div>
        </div>

        {/* Top navigation bar */}
        <div className="flex items-center justify-between px-8 py-5 border-b border-slate-100 bg-white flex-shrink-0">
          <div className="flex items-center gap-3">
            {step === 2 && (
              <button onClick={() => setStep(1)} className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors mr-1">
                <i className="ri-arrow-left-s-line"></i>
              </button>
            )}
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Step {step} of 2
              </p>
              <h2 className="font-black text-slate-800">
                {step === 1 ? 'Select Your Role' : `Register as ${role?.title}`}
              </h2>
            </div>
          </div>
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${step >= 1 ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-400'}`}>
              {step > 1 ? <i className="ri-check-line"></i> : '1'}
            </div>
            <div className={`w-12 h-1 rounded-full transition-all ${step >= 2 ? 'bg-[#003366]' : 'bg-slate-200'}`}></div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black ${step >= 2 ? 'bg-[#003366] text-white' : 'bg-slate-100 text-slate-400'}`}>
              2
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 p-6 md:p-8 lg:p-10">

          {/* ══ STEP 1: ROLE SELECTION ══════════════════════════════════ */}
          {step === 1 && (
            <div className="max-w-2xl mx-auto">
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-black text-slate-900 mb-1">Register as</h3>
                <p className="text-slate-500 text-sm">Select your role to begin the appropriate registration process.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {ROLES.map(r => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setSelectedRole(r.id)}
                    className={`text-left p-5 rounded-2xl border-2 transition-all group hover:shadow-lg hover:-translate-y-0.5
                      ${selectedRole === r.id
                        ? `${r.border} bg-white shadow-md`
                        : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl ${r.bg} ${r.color} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                        <i className={`${r.icon} text-2xl`}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h4 className="font-black text-slate-900 text-sm leading-tight">{r.title}</h4>
                          {selectedRole === r.id && (
                            <div className={`w-5 h-5 rounded-full ${r.bg} ${r.color} flex items-center justify-center flex-shrink-0`}>
                              <i className="ri-check-line text-xs"></i>
                            </div>
                          )}
                        </div>
                        <p className={`text-[10px] font-bold uppercase tracking-widest mb-2 ${r.color}`}>{r.subtitle}</p>
                        <p className="text-xs text-slate-500 leading-relaxed">{r.description}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={!selectedRole}
                onClick={() => setStep(2)}
                className="w-full py-4 rounded-2xl text-white font-black text-sm tracking-wide transition-all
                  flex items-center justify-center gap-2 shadow-lg
                  disabled:opacity-40 disabled:cursor-not-allowed
                  hover:opacity-90 active:scale-[.98]"
                style={{ background: 'linear-gradient(135deg,#003366,#004aad)' }}
              >
                <i className="ri-arrow-right-line"></i>
                Continue with {selectedRole ? role?.title : 'Selected Role'}
              </button>

              <p className="mt-5 text-center text-xs text-slate-400">
                Already registered?{' '}
                <button type="button" onClick={() => navigate('/auth/login')} className="text-[#003366] font-bold hover:underline">
                  Sign In here
                </button>
              </p>
            </div>
          )}

          {/* ══ STEP 2: DYNAMIC FORM ════════════════════════════════════ */}
          {step === 2 && selectedRole && (
            <form onSubmit={handleSubmit} noValidate className="max-w-3xl mx-auto space-y-8">

              {/* ROLE BADGE */}
              <div className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full border ${role?.border} ${role?.bg}`}>
                <i className={`${role?.icon} ${role?.color}`}></i>
                <span className={`text-xs font-black ${role?.color} uppercase tracking-widest`}>{role?.title}</span>
              </div>

              {/* ── PERSONAL DETAILS ───────────────────────────────────── */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <SectionHead icon="ri-user-3-fill" title="Personal Details" tip="Basic identity information as per government records" />
                <div className="space-y-4">
                  <div>
                    <Label text="Full Name" required />
                    <input
                      type="text" autoFocus
                      title="Enter your full name as it appears on your official ID"
                      className={inputCls(errors.fullName)}
                      placeholder="e.g. Rajesh Kumar Sharma"
                      value={form.fullName}
                      onChange={e => set('fullName', e.target.value)}
                    />
                    <ErrMsg msg={errors.fullName} />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label text="Gender" required />
                      <select className={selectCls(errors.gender)} value={form.gender} onChange={e => set('gender', e.target.value)}
                        title="Your biological sex as per official records">
                        <option value="">Select gender…</option>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Transgender</option>
                        <option>Prefer not to say</option>
                      </select>
                      <ErrMsg msg={errors.gender} />
                    </div>
                    <div>
                      <Label text="Date of Birth" required />
                      <input type="date" className={inputCls(errors.dob)} value={form.dob}
                        title="Your date of birth"
                        max={new Date().toISOString().split('T')[0]}
                        onChange={e => set('dob', e.target.value)} />
                      <ErrMsg msg={errors.dob} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label text="Mobile Number" required />
                      <div className="flex gap-2">
                        <div className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm font-semibold">+91</span>
                          <input type="tel" maxLength={10} className={inputCls(errors.mobile) + ' pl-12'}
                            title="10-digit mobile number registered in India"
                            placeholder="98765 43210"
                            value={form.mobile}
                            onChange={e => set('mobile', e.target.value.replace(/\D/g, ''))} />
                        </div>
                        <button type="button" onClick={sendOtp} disabled={otpLoading || form.otpSent}
                          className="px-4 py-3 rounded-xl text-xs font-bold text-white transition-all whitespace-nowrap
                            disabled:opacity-50 flex items-center gap-1.5"
                          style={{ background: 'linear-gradient(135deg,#003366,#004aad)' }}>
                          {otpLoading
                            ? <><i className="ri-loader-4-line animate-spin"></i> Sending…</>
                            : form.otpSent
                              ? <><i className="ri-check-line"></i> Sent</>
                              : <><i className="ri-message-2-line"></i> Send OTP</>}
                        </button>
                      </div>
                      <ErrMsg msg={errors.mobile} />
                    </div>

                    {form.otpSent && (
                      <div>
                        <Label text="Enter OTP" required />
                        <input type="text" maxLength={6} className={inputCls() + ' tracking-[0.4em] font-mono text-xl text-center'}
                          placeholder="• • • • • •"
                          value={form.otp}
                          onChange={e => set('otp', e.target.value.replace(/\D/g, ''))} />
                        <p className="mt-1 text-[10px] text-[#003366] font-semibold">Demo: use any 6 digits</p>
                      </div>
                    )}

                    {!form.otpSent && (
                      <div>
                        <Label text="Email Address" required />
                        <input type="email" className={inputCls(errors.email)}
                          title="Official or personal email address for account-related communications"
                          placeholder="name@example.gov.in"
                          value={form.email}
                          onChange={e => set('email', e.target.value)} />
                        <ErrMsg msg={errors.email} />
                      </div>
                    )}
                  </div>

                  {form.otpSent && (
                    <div>
                      <Label text="Email Address" required />
                      <input type="email" className={inputCls(errors.email)}
                        title="Official or personal email address for account-related communications"
                        placeholder="name@example.gov.in"
                        value={form.email}
                        onChange={e => set('email', e.target.value)} />
                      <ErrMsg msg={errors.email} />
                    </div>
                  )}

                  {/* Password */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label text="Password" required />
                      <div className="relative">
                        <input type={showPass ? 'text' : 'password'} className={inputCls(errors.password) + ' pr-10'}
                          title="Minimum 8 characters with uppercase, number, and special character"
                          placeholder="Create a strong password"
                          value={form.password}
                          onChange={e => set('password', e.target.value)} />
                        <button type="button" onClick={() => setShowPass(v => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                          <i className={showPass ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                        </button>
                      </div>
                      {form.password && (
                        <div className="mt-2">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                              <div className="h-full rounded-full transition-all" style={{ width: `${pw.pct}%`, background: pw.color }} />
                            </div>
                            <span className="text-[10px] font-bold" style={{ color: pw.color }}>{pw.label}</span>
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">Use 8+ chars · uppercase · number · symbol</p>
                        </div>
                      )}
                      <ErrMsg msg={errors.password} />
                    </div>
                    <div>
                      <Label text="Confirm Password" required />
                      <div className="relative">
                        <input type={showConfirm ? 'text' : 'password'} className={inputCls(errors.confirmPassword) + ' pr-10'}
                          placeholder="Re-enter password"
                          value={form.confirmPassword}
                          onChange={e => set('confirmPassword', e.target.value)} />
                        <button type="button" onClick={() => setShowConfirm(v => !v)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                          <i className={showConfirm ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                        </button>
                        {form.confirmPassword && (
                          <i className={`absolute right-9 top-1/2 -translate-y-1/2 text-sm
                            ${form.password === form.confirmPassword ? 'ri-check-line text-green-500' : 'ri-close-line text-red-400'}`}></i>
                        )}
                      </div>
                      <ErrMsg msg={errors.confirmPassword} />
                    </div>
                  </div>

                  {/* Aadhaar — citizen only (optional) */}
                  {selectedRole === 'citizen' && (
                    <div>
                      <Label text="Aadhaar Number (Optional)" />
                      <input type="text" className={inputCls()} maxLength={14}
                        title="Your 12-digit Aadhaar number. This is optional and stored securely."
                        placeholder="XXXX-XXXX-XXXX"
                        value={form.aadhaar}
                        onChange={e => set('aadhaar', maskAadhaar(e.target.value))} />
                      <p className="text-[10px] text-slate-400 mt-1"><i className="ri-lock-2-line mr-0.5"></i>Encrypted & stored as per MoHFW data standards. Not shared externally.</p>
                    </div>
                  )}
                </div>
              </div>

              {/* ── PROFESSIONAL DETAILS (role-specific) ────────────────── */}
              {(selectedRole === 'asha' || selectedRole === 'doctor' || selectedRole === 'district' || selectedRole === 'state') && (
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                  <SectionHead icon="ri-briefcase-4-fill" title="Professional Details" tip="Official credentials used to verify your account" />
                  <div className="space-y-4">

                    {/* ASHA Fields */}
                    {selectedRole === 'asha' && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label text="ASHA Worker ID" required />
                            <input type="text" className={inputCls(errors.ashaId)}
                              title="Your officially assigned ASHA Worker ID (e.g. ASHA-MJL-0023)"
                              placeholder="e.g. ASHA-MJL-0023"
                              value={form.ashaId}
                              onChange={e => set('ashaId', e.target.value)} />
                            <ErrMsg msg={errors.ashaId} />
                          </div>
                          <div>
                            <Label text="Years of Experience" />
                            <select className={selectCls()} value={form.experience} onChange={e => set('experience', e.target.value)}
                              title="Number of years you have worked as an ASHA Worker">
                              <option value="">Select…</option>
                              {['Less than 1 year', '1–3 years', '3–5 years', '5–10 years', '10+ years'].map(v => <option key={v}>{v}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label text="Assigned Sub-Center" />
                            <input type="text" className={inputCls()}
                              title="Name of the sub-center you are attached to"
                              placeholder="e.g. Majuli North Sub-Center"
                              value={form.subCenter}
                              onChange={e => set('subCenter', e.target.value)} />
                          </div>
                          <div>
                            <Label text="Primary Health Center (PHC)" required />
                            <input type="text" className={inputCls(errors.phc)}
                              title="Name of PHC under which you operate"
                              placeholder="e.g. Garmur PHC"
                              value={form.phc}
                              onChange={e => set('phc', e.target.value)} />
                            <ErrMsg msg={errors.phc} />
                          </div>
                        </div>
                        <div>
                          <Label text="Assigned Villages / Habitations" />
                          <textarea className={inputCls() + ' h-20 resize-none'}
                            title="Enter the names of villages/habitations you are responsible for, separated by commas"
                            placeholder="e.g. Majuli Village, Kamalabari, Garjanbari…"
                            value={form.assignedVillages}
                            onChange={e => set('assignedVillages', e.target.value)} />
                          <p className="text-[10px] text-slate-400 mt-1">Separate multiple villages with commas</p>
                        </div>
                      </>
                    )}

                    {/* Doctor Fields */}
                    {selectedRole === 'doctor' && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label text="Medical Registration Number" required />
                            <input type="text" className={inputCls(errors.medRegNo)}
                              title="Registration number issued by your State Medical Council"
                              placeholder="e.g. TS-MED-2019-04521"
                              value={form.medRegNo}
                              onChange={e => set('medRegNo', e.target.value)} />
                            <ErrMsg msg={errors.medRegNo} />
                          </div>
                          <div>
                            <Label text="Specialization" />
                            <select className={selectCls()} value={form.specialization} onChange={e => set('specialization', e.target.value)}
                              title="Your primary medical specialization">
                              <option value="">Select…</option>
                              {SPECIALIZATIONS.map(s => <option key={s}>{s}</option>)}
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label text="Hospital / PHC Name" required />
                            <input type="text" className={inputCls(errors.hospitalName)}
                              title="Name of the hospital or PHC where you are currently posted"
                              placeholder="e.g. Nalgonda Dist. Hospital"
                              value={form.hospitalName}
                              onChange={e => set('hospitalName', e.target.value)} />
                            <ErrMsg msg={errors.hospitalName} />
                          </div>
                          <div>
                            <Label text="Designation" />
                            <input type="text" className={inputCls()}
                              title="Your official designation (e.g. Medical Officer Grade-2)"
                              placeholder="e.g. Medical Officer Grade-2"
                              value={form.designation}
                              onChange={e => set('designation', e.target.value)} />
                          </div>
                        </div>
                      </>
                    )}

                    {/* District / State Fields */}
                    {(selectedRole === 'district' || selectedRole === 'state') && (
                      <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label text="Employee ID" required />
                            <input type="text" className={inputCls(errors.employeeId)}
                              title="Your government employee identification number"
                              placeholder="e.g. GOI-TS-DHO-00241"
                              value={form.employeeId}
                              onChange={e => set('employeeId', e.target.value)} />
                            <ErrMsg msg={errors.employeeId} />
                          </div>
                          <div>
                            <Label text="Designation" required />
                            <input type="text" className={inputCls(errors.deptDesignation)}
                              title="Your official designation in the government hierarchy"
                              placeholder={selectedRole === 'district' ? 'e.g. District Health Officer' : 'e.g. Joint Director of Health'}
                              value={form.deptDesignation}
                              onChange={e => set('deptDesignation', e.target.value)} />
                            <ErrMsg msg={errors.deptDesignation} />
                          </div>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <Label text="Department" />
                            <input type="text" className={inputCls()}
                              title="Government department you belong to"
                              placeholder="e.g. Directorate of Public Health"
                              value={form.department}
                              onChange={e => set('department', e.target.value)} />
                          </div>
                          <div>
                            <Label text="Office Address" />
                            <input type="text" className={inputCls()}
                              title="Your official office address"
                              placeholder="e.g. Collectorate Complex, Nalgonda"
                              value={form.officeAddress}
                              onChange={e => set('officeAddress', e.target.value)} />
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              )}

              {/* ── LOCATION DETAILS ────────────────────────────────────── */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <SectionHead icon="ri-map-pin-2-fill" title="Location Details" tip="Jurisdiction and service area information" />
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label text="State" required />
                      <select className={selectCls(errors.state)} value={form.state} onChange={e => set('state', e.target.value)}
                        title="The Indian state where you are registered or operate" disabled={selectedRole === 'state' && !!form.state}>
                        <option value="">Select State…</option>
                        {INDIAN_STATES.map(s => <option key={s}>{s}</option>)}
                      </select>
                      <ErrMsg msg={errors.state} />
                    </div>

                    {selectedRole !== 'state' && (
                      <div>
                        <Label text="District" required={selectedRole !== 'state'} />
                        <input type="text" className={inputCls(errors.district)}
                          title="Name of the district within your state"
                          placeholder="e.g. Nalgonda"
                          value={form.district}
                          onChange={e => set('district', e.target.value)} />
                        <ErrMsg msg={errors.district} />
                      </div>
                    )}
                  </div>

                  {(selectedRole === 'citizen' || selectedRole === 'asha') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label text="Mandal / Block" />
                        <input type="text" className={inputCls()}
                          title="Name of the administrative block (mandal) within your district"
                          placeholder="e.g. Miryalaguda"
                          value={form.block}
                          onChange={e => set('block', e.target.value)} />
                      </div>
                      <div>
                        <Label text="Village / Town" />
                        <input type="text" className={inputCls()}
                          title="Name of your village or town"
                          placeholder="e.g. Damaracherla"
                          value={form.village}
                          onChange={e => set('village', e.target.value)} />
                      </div>
                    </div>
                  )}

                  {selectedRole === 'citizen' && (
                    <>
                      <div>
                        <Label text="House Number / Street" />
                        <input type="text" className={inputCls()}
                          title="Your full residential address within the village/town"
                          placeholder="e.g. H.No. 4-52, Main Road"
                          value={form.street}
                          onChange={e => set('street', e.target.value)} />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <Label text="Number of Family Members" />
                          <input type="number" min={1} max={30} className={inputCls()}
                            title="Total number of people living in your household including yourself"
                            placeholder="e.g. 4"
                            value={form.familyMembers}
                            onChange={e => set('familyMembers', e.target.value)} />
                        </div>
                        <div>
                          <Label text="Primary Water Source" required />
                          <select className={selectCls(errors.waterSource)} value={form.waterSource}
                            title="The main water source used by your household"
                            onChange={e => set('waterSource', e.target.value)}>
                            <option value="">Select source…</option>
                            {WATER_SOURCES.map(w => <option key={w}>{w}</option>)}
                          </select>
                          <ErrMsg msg={errors.waterSource} />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* ── VERIFICATION DOCUMENTS ──────────────────────────────── */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <SectionHead icon="ri-shield-check-fill" title="Verification Documents"
                  tip="Uploaded documents are reviewed by our team before your account is activated" />
                <div className="space-y-4">
                  {selectedRole === 'asha' && (
                    <FileUpload
                      label="Government / ASHA ID Proof"
                      hint="PDF, JPG or PNG · Max 5MB · Voter ID, Aadhaar, or official ASHA card"
                      inputRef={idProofRef}
                      file={form.idProofFile}
                      onChange={f => set('idProofFile', f)}
                    />
                  )}
                  {selectedRole === 'doctor' && (
                    <FileUpload
                      label="Medical License / Registration Certificate"
                      hint="PDF, JPG or PNG · Max 5MB · State Medical Council certificate"
                      inputRef={licenseRef}
                      file={form.licenseFile}
                      onChange={f => set('licenseFile', f)}
                    />
                  )}
                  {(selectedRole === 'district' || selectedRole === 'state') && (
                    <FileUpload
                      label="Government Authorization Letter / ID"
                      hint="PDF, JPG or PNG · Max 5MB · Official government ID or authorization letter"
                      inputRef={govIdRef}
                      file={form.govIdFile}
                      onChange={f => set('govIdFile', f)}
                    />
                  )}
                  {selectedRole === 'citizen' && (
                    <div className="p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                      <i className="ri-information-fill text-blue-500 mt-0.5"></i>
                      <div>
                        <p className="text-sm font-bold text-blue-800">No documents required</p>
                        <p className="text-xs text-blue-600 mt-0.5">
                          Citizens can register immediately. Your account will be activated after mobile OTP verification.
                        </p>
                      </div>
                    </div>
                  )}
                  <div className="p-4 bg-amber-50 border border-amber-100 rounded-xl flex items-start gap-3 text-xs text-amber-700">
                    <i className="ri-lock-2-fill mt-0.5 flex-shrink-0"></i>
                    <p>All documents are encrypted and stored securely under IT Act 2000. They are only accessed by authorized government officials for verification purposes and will not be shared with third parties.</p>
                  </div>
                </div>
              </div>

              {/* ── TERMS & SUBMIT ───────────────────────────────────────── */}
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" checked={form.terms}
                    onChange={e => set('terms', e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#003366] cursor-pointer flex-shrink-0" />
                  <span className="text-sm text-slate-600 leading-relaxed">
                    I hereby declare that the information provided is true and accurate to the best of my knowledge.
                    I agree to the{' '}
                    <span className="text-[#003366] font-bold underline cursor-pointer">Terms of Service</span>,{' '}
                    <span className="text-[#003366] font-bold underline cursor-pointer">Privacy Policy</span>, and{' '}
                    <span className="text-[#003366] font-bold underline cursor-pointer">NHA Data Governance Framework</span>.
                  </span>
                </label>
                <ErrMsg msg={errors.terms} />

                {Object.keys(errors).length > 0 && (
                  <div className="mt-4 p-3 bg-red-50 border border-red-100 rounded-xl flex items-start gap-2 text-xs text-red-700">
                    <i className="ri-error-warning-fill mt-0.5"></i>
                    <p>Please correct the {Object.keys(errors).length} error(s) above before submitting.</p>
                  </div>
                )}

                <div className="flex gap-4 mt-6">
                  <button type="button" onClick={() => setStep(1)}
                    className="flex-1 py-4 border-2 border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-slate-50 transition-all text-sm flex items-center justify-center gap-2">
                    <i className="ri-arrow-left-line"></i> Back
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-2 flex-grow py-4 rounded-2xl text-white font-black text-sm tracking-wide
                      transition-all hover:opacity-90 active:scale-[.98] disabled:opacity-60
                      flex items-center justify-center gap-2 shadow-lg shadow-[#003366]/20"
                    style={{ background: 'linear-gradient(135deg,#003366,#004aad)' }}>
                    {loading
                      ? <><i className="ri-loader-4-line animate-spin"></i> Submitting Registration…</>
                      : <><i className="ri-send-plane-fill"></i> Submit Registration</>}
                  </button>
                </div>
                <p className="text-center text-[10px] text-slate-400 mt-4">
                  Authorized personnel only · Unauthorized access is punishable under the IT Act, 2000
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
