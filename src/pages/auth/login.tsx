import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

// ── Types ──────────────────────────────────────────────────────────────────────
type AuthMode = 'login' | 'signup';

// ══════════════════════════════════════════════════════════════════════════════
export default function LoginPage() {
  const navigate = useNavigate();
  const { login, user } = useAuth();

  // ── Shared state ──────────────────────────────────────────────────────────
  const [mode, setMode] = useState<AuthMode>('login');
  const [transitioning, setTransitioning] = useState(false);

  // ── Login state ──────────────────────────────────────────────────────────
  const [loginMethod, setLoginMethod] = useState<'mobile' | 'email'>('mobile');
  const [identifier, setIdentifier] = useState('');
  const [secret, setSecret] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [step, setStep] = useState<'ID' | 'OTP'>('ID');
  const [timer, setTimer] = useState(60);
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [autoLoggingIn, setAutoLoggingIn] = useState<string | null>(null);

  // ── OTP timer ──────────────────────────────────────────────────────────────
  useEffect(() => {
    let iv: any;
    if (step === 'OTP' && timer > 0) iv = setInterval(() => setTimer(t => t - 1), 1000);
    return () => clearInterval(iv);
  }, [step, timer]);

  // ── Redirect on auth ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!user) return;
    const routes: Record<string, string> = {
      SUPER_ADMIN: '/admin/dashboard',
      CLINIC: '/clinic/dashboard',
      STATE_AUTHORITY: '/state/dashboard',
      DHO: '/district/dashboard',
      DISTRICT_ADMIN: '/district/dashboard',
    };
    if (routes[user.role]) { navigate(routes[user.role]); return; }
    if (user.role === 'COMMUNITY_MEMBER')
      navigate(user.profile?.isProfileComplete ? '/community/dashboard' : '/community/setup');
    else if (user.role === 'ASHA_WORKER')
      navigate(user.profile?.isProfileComplete ? '/asha/dashboard' : '/asha/verify');
    else navigate('/dashboard');
  }, [user, navigate]);

  // ── Switch mode with animation ────────────────────────────────────────────
  const switchMode = (m: AuthMode) => {
    if (m === mode) return;
    if (m === 'signup') { navigate('/auth/register'); return; }
    setTransitioning(true);
    setTimeout(() => { setMode(m); setTransitioning(false); }, 250);
  };

  // ── Login handlers ─────────────────────────────────────────────────────────
  const handleInitialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginMethod === 'mobile') {
      if (!/^\d{10}$/.test(identifier)) { setLoginError('Enter a valid 10-digit mobile number.'); return; }
      setStep('OTP'); setTimer(60); setLoginError('');
    } else handleLogin();
  };

  const handleLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setLoginError(''); setLoading(true);
    try {
      await login(loginMethod === 'mobile' ? 'OTP' : 'PASSWORD', identifier, secret);
    } catch (err: any) {
      setLoginError(err.message || 'Invalid credentials. Try demo cards below.');
      setLoading(false);
    }
  };

  const handleDemoLogin = async (cred: typeof demoCredentials[0]) => {
    setAutoLoggingIn(cred.role); setLoginMethod(cred.method as any);
    setIdentifier(cred.id); setSecret(cred.secret);
    setLoginError(''); setStep(cred.type === 'OTP' ? 'OTP' : 'ID');
    setTimeout(async () => {
      try { await login(cred.type === 'OTP' ? 'OTP' : 'PASSWORD', cred.id, cred.secret); }
      catch (err: any) { setLoginError(err.message || 'Demo login failed'); setAutoLoggingIn(null); }
    }, 500);
  };

  // ── Demo credentials ───────────────────────────────────────────────────────
  const demoCredentials = [
    { role: 'State Authority', method: 'email', id: 'state.demo@dharma.gov', secret: 'State@123', type: 'PASS', icon: 'ri-building-4-line' },
    { role: 'District Admin', method: 'email', id: 'collector.demo@dharma.gov', secret: 'Collector@123', type: 'PASS', icon: 'ri-government-line' },
    { role: 'Doctor', method: 'email', id: 'doctor.demo@dharma.gov', secret: 'Doctor@123', type: 'PASS', icon: 'ri-stethoscope-line' },
    { role: 'ASHA Worker', method: 'mobile', id: '9000000001', secret: '123456', type: 'OTP', icon: 'ri-nurse-line' },
    { role: 'Super Admin', method: 'email', id: 'admin', secret: 'admin123', type: 'PASS', icon: 'ri-shield-star-line' },
    { role: 'Community', method: 'mobile', id: '9876543210', secret: '123456', type: 'OTP', icon: 'ri-user-line' },
  ];

  // ── Field helper ───────────────────────────────────────────────────────────
  const Field = ({ id, label, icon, error, children }: { id: string; label: string; icon: string; error?: string; children: React.ReactNode }) => (
    <div>
      <label htmlFor={id} className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1.5">
        {label}
      </label>
      <div className="relative">{children}</div>
      {error && <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1"><i className="ri-error-warning-fill"></i>{error}</p>}
    </div>
  );

  const inputCls = (err?: string) =>
    `w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-lg text-sm font-medium text-slate-800
     focus:outline-none focus:ring-2 transition-all
     ${err ? 'border-red-400 focus:ring-red-200' : 'border-slate-200 focus:border-[#004aad] focus:ring-[#004aad]/15'}`;

  const IconLeft = ({ name }: { name: string }) => (
    <i className={`${name} absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-base pointer-events-none`}></i>
  );

  return (
    <div className="min-h-screen flex">

      {/* ════════════════════════════════════════════════════════════════
          LEFT PANEL — Visual hero
      ════════════════════════════════════════════════════════════════ */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col relative overflow-hidden"
      >
        {/* Full-bleed real photo */}
        <img
          src="https://images.unsplash.com/photo-1584515933487-779824d29309?w=900&q=85&fit=crop"
          alt="Healthcare worker with community"
          className="absolute inset-0 w-full h-full object-cover object-center"
          onError={(e) => {
            // Fallback to another healthcare image if first fails
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?w=900&q=85&fit=crop';
          }}
        />

        {/* Dark blue gradient overlay for readability */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(160deg, rgba(0,31,91,0.88) 0%, rgba(0,74,173,0.80) 50%, rgba(0,31,91,0.92) 100%)',
        }} />

        {/* Subtle vignette */}
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 40%, rgba(0,0,0,0.35) 100%)',
        }} />

        {/* Top Gov Strip */}
        <div className="relative z-10 flex items-center gap-3 px-8 pt-8 pb-4 border-b border-white/10">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="Emblem of India" className="w-10 h-10 invert"
          />
          <div>
            <p className="text-white font-bold text-sm tracking-wide leading-tight">Government of India</p>
            <p className="text-blue-300 text-[11px]">Ministry of Health & Family Welfare</p>
          </div>
          <div className="ml-auto px-2 py-1 bg-[#ffcc00]/20 border border-[#ffcc00]/40 rounded text-[#ffcc00] text-[10px] font-bold tracking-wide">
            OFFICIAL
          </div>
        </div>

        {/* Hero content */}
        <div className="relative z-10 flex-1 flex flex-col justify-center px-10">
          {/* Icon cluster */}
          <div className="flex gap-4 mb-8">
            {[
              { icon: 'ri-heart-pulse-line', label: 'Health Monitoring', color: '#ffcc00' },
              { icon: 'ri-map-pin-2-line', label: 'Rural Coverage', color: '#60ef9a' },
              { icon: 'ri-shield-cross-line', label: 'Early Detection', color: '#60c5ff' },
            ].map(({ icon, label, color }) => (
              <div key={icon} className="flex-1 bg-white/8 backdrop-blur border border-white/12 rounded-2xl p-4 text-center">
                <i className={`${icon} text-2xl`} style={{ color }}></i>
                <p className="text-white/70 text-[10px] mt-1.5 font-medium leading-tight">{label}</p>
              </div>
            ))}
          </div>

          <h1 className="text-3xl font-black text-white leading-tight mb-3">
            Smart Health<br />
            <span style={{ color: '#ffcc00' }}>Assistance</span> &<br />
            Early Detection
          </h1>
          <p className="text-blue-200 text-sm leading-relaxed mb-8 max-w-xs">
            AI-powered community health monitoring system for safer, healthier communities across India.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { v: '4.2L+', l: 'Citizens Covered' },
              { v: '850+', l: 'ASHA Workers' },
              { v: '96%', l: 'Outbreak Detection' },
            ].map(({ v, l }) => (
              <div key={l} className="bg-white/8 border border-white/12 rounded-xl p-3 text-center">
                <p className="text-[#ffcc00] text-xl font-black">{v}</p>
                <p className="text-blue-200 text-[10px] mt-0.5 leading-tight">{l}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom strip */}
        <div className="relative z-10 px-8 py-6 border-t border-white/10">
          <p className="text-blue-300 text-[11px] text-center">
            Secured by Government of India Digital Infrastructure · Data protected under IT Act 2000
          </p>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          RIGHT PANEL — Auth form
      ════════════════════════════════════════════════════════════════ */}
      <div className="w-full lg:w-1/2 flex flex-col bg-gray-50 overflow-y-auto">

        {/* Mobile-only top bar */}
        <div className="lg:hidden flex items-center gap-3 px-5 py-4 bg-[#004aad] text-white">
          <img src="https://upload.wikimedia.org/wikipedia/commons/5/55/Emblem_of_India.svg"
            alt="Emblem" className="w-7 h-7 invert" />
          <div>
            <p className="font-bold text-sm">Smart Health Assistance System</p>
            <p className="text-blue-200 text-[10px]">Ministry of Health & Family Welfare</p>
          </div>
        </div>

        <div className="flex-1 flex items-start lg:items-center justify-center p-6 py-8">
          <div className="w-full max-w-md">

            {/* ── Mode tabs ──────────────────────────────────────────────── */}
            <div className="flex mb-6 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              {(['login', 'signup'] as AuthMode[]).map((m) => (
                <button
                  key={m}
                  onClick={() => switchMode(m)}
                  className={`flex-1 py-3 text-sm font-bold tracking-wide transition-all
                    ${mode === m
                      ? 'bg-[#004aad] text-white'
                      : 'text-slate-500 hover:text-[#004aad] hover:bg-slate-50'}`}
                >
                  {m === 'login' ? '🔐 Sign In' : '✍️ Register'}
                </button>
              ))}
            </div>

            {/* ── Card ───────────────────────────────────────────────────── */}
            <div
              className={`bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden
                transition-all duration-250
                ${transitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'}`}
            >
              {/* Card header */}
              <div className="px-7 pt-7 pb-5 border-b border-slate-100 bg-slate-50/60">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-white text-xl"
                    style={{ background: 'linear-gradient(135deg,#004aad,#0a6fc2)' }}>
                    <i className={mode === 'login' ? 'ri-shield-keyhole-line' : 'ri-user-add-line'}></i>
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-800">
                      {mode === 'login'
                        ? (step === 'OTP' ? 'OTP Verification' : 'Authorized Sign In')
                        : 'Create Your Account'}
                    </h2>
                    <p className="text-[11px] text-slate-400">
                      {mode === 'login'
                        ? (step === 'OTP' ? `Code sent to +91 ${identifier}` : 'Sign in to access your dashboard')
                        : 'Register for the Smart Health System'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="px-7 py-6">

                {/* ══════════ LOGIN FORM ══════════════════════════════════ */}
                {mode === 'login' && (
                  <form onSubmit={step === 'ID' ? handleInitialSubmit : handleLogin} className="space-y-4">
                    {loginError && (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start gap-2">
                        <i className="ri-error-warning-fill text-red-500 mt-0.5 shrink-0"></i>
                        <p className="text-xs text-red-700">{loginError}</p>
                      </div>
                    )}

                    {step === 'ID' ? (
                      <>
                        {/* Login method toggle */}
                        <div className="flex rounded-lg overflow-hidden border border-slate-200 text-sm">
                          {(['mobile', 'email'] as const).map((m) => (
                            <button key={m} type="button"
                              onClick={() => { setLoginMethod(m); setIdentifier(''); setSecret(''); setLoginError(''); }}
                              className={`flex-1 py-2.5 font-semibold transition-all
                                ${loginMethod === m ? 'bg-[#004aad] text-white' : 'bg-white text-slate-500 hover:bg-slate-50'}`}
                            >
                              {m === 'mobile' ? '📱 Mobile / OTP' : '📧 Email / Password'}
                            </button>
                          ))}
                        </div>

                        <Field id="identifier" label={loginMethod === 'mobile' ? 'Mobile Number' : 'Email / Username'} icon="ri-user-line">
                          <IconLeft name={loginMethod === 'mobile' ? 'ri-phone-line' : 'ri-mail-line'} />
                          <input
                            id="identifier" type={loginMethod === 'mobile' ? 'tel' : 'text'}
                            value={identifier} onChange={e => setIdentifier(e.target.value)}
                            placeholder={loginMethod === 'mobile' ? '98765 43210' : 'user@example.gov.in'}
                            className={inputCls()} required autoFocus
                          />
                        </Field>

                        {loginMethod === 'email' && (
                          <Field id="password" label="Password" icon="ri-lock-line">
                            <IconLeft name="ri-lock-line" />
                            <input
                              id="password" type={showPass ? 'text' : 'password'}
                              value={secret} onChange={e => setSecret(e.target.value)}
                              placeholder="••••••••"
                              className={inputCls() + ' pr-10'} required
                            />
                            <button type="button" onClick={() => setShowPass(v => !v)}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                              <i className={showPass ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                            </button>
                          </Field>
                        )}

                        {loginMethod === 'email' && (
                          <div className="flex items-center justify-between text-xs">
                            <label className="flex items-center gap-2 cursor-pointer text-slate-600 font-medium">
                              <input type="checkbox" checked={rememberMe} onChange={e => setRememberMe(e.target.checked)}
                                className="accent-[#004aad]" />
                              Remember me
                            </label>
                            <button type="button" className="text-[#004aad] font-semibold hover:underline">
                              Forgot Password?
                            </button>
                          </div>
                        )}
                      </>
                    ) : (
                      /* OTP step */
                      <Field id="otp" label="6-Digit OTP" icon="ri-key-line">
                        <IconLeft name="ri-key-line" />
                        <input
                          id="otp" type="text" maxLength={6}
                          value={secret} onChange={e => setSecret(e.target.value)}
                          placeholder="1 2 3 4 5 6"
                          className={inputCls() + ' tracking-[0.4em] font-mono text-xl'} required autoFocus
                        />
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-[11px] text-slate-400">
                            {timer > 0 ? `Resend in ${timer}s` : "Didn't receive OTP?"}
                          </span>
                          <button type="button" disabled={timer > 0} onClick={() => setTimer(60)}
                            className="text-[11px] font-bold text-[#004aad] disabled:opacity-30">
                            Resend OTP
                          </button>
                        </div>
                      </Field>
                    )}

                    <button type="submit" disabled={loading || autoLoggingIn !== null}
                      className="w-full py-3 rounded-xl text-sm font-black text-white tracking-wide
                        transition-all hover:opacity-90 active:scale-[.98] disabled:opacity-60
                        flex items-center justify-center gap-2 shadow-lg shadow-[#004aad]/20"
                      style={{ background: 'linear-gradient(135deg,#004aad,#0a6fc2)' }}>
                      {loading
                        ? <><i className="ri-loader-4-line animate-spin"></i> Verifying...</>
                        : step === 'ID' && loginMethod === 'mobile' ? '📨 Send OTP' : '🔐 Sign In'}
                    </button>

                    {step === 'OTP' && (
                      <button type="button" onClick={() => setStep('ID')}
                        className="w-full py-2 text-sm font-semibold text-slate-400 hover:text-[#004aad] transition-colors">
                        ← Change {loginMethod === 'mobile' ? 'Number' : 'Email'}
                      </button>
                    )}

                    {/* Demo credentials */}
                    <div className="pt-4 border-t border-slate-100">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-3">
                        ⚡ Quick Demo Access
                      </p>
                      <div className="grid grid-cols-2 gap-2">
                        {demoCredentials.map((cred) => (
                          <button key={cred.role} type="button"
                            onClick={() => handleDemoLogin(cred)}
                            disabled={autoLoggingIn !== null}
                            className={`flex items-center gap-2 p-2.5 rounded-xl border text-left text-xs
                              transition-all hover:border-[#004aad]/30 hover:bg-[#e6f0ff]
                              ${autoLoggingIn === cred.role
                                ? 'border-[#004aad] bg-[#e6f0ff] animate-pulse'
                                : 'border-slate-200 bg-white'}
                              disabled:opacity-50`}
                          >
                            <i className={`${cred.icon} text-lg text-[#004aad]`}></i>
                            <div className="min-w-0">
                              <span className="font-bold text-slate-800 block truncate">{cred.role}</span>
                              <span className="text-[9px] text-slate-400 truncate block">
                                {autoLoggingIn === cred.role ? '⏳ Logging in…' : cred.id}
                              </span>
                            </div>
                            {autoLoggingIn === cred.role && <i className="ri-loader-4-line animate-spin text-[#004aad] ml-auto shrink-0"></i>}
                          </button>
                        ))}
                      </div>
                    </div>
                  </form>
                )}

                {/* ══════════ REGISTER CTA ════════════════════════════════ */}
                {mode === 'signup' && (
                  <>
                    {false ? (
                      <div className="py-10 text-center">
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                          <i className="ri-check-line text-3xl text-green-600"></i>
                        </div>
                        <h3 className="text-lg font-black text-slate-800 mb-1">Registration Successful!</h3>
                        <p className="text-sm text-slate-500">Redirecting you to Sign In…</p>
                      </div>
                    ) : (
                      <div className="space-y-5 py-2">
                        <div className="text-center">
                          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl"
                            style={{ background: 'linear-gradient(135deg,#003366,#004aad)' }}>
                            <i className="ri-user-add-line"></i>
                          </div>
                          <h3 className="text-base font-black text-slate-800 mb-1">New User Registration</h3>
                          <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                            Our registration process collects role-specific information to give you a tailored dashboard experience.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-2.5">
                          {[
                            { icon: 'ri-community-line', label: 'Citizen / Community Member', color: 'text-blue-600 bg-blue-50' },
                            { icon: 'ri-nurse-line', label: 'ASHA Worker', color: 'text-purple-600 bg-purple-50' },
                            { icon: 'ri-stethoscope-line', label: 'Medical Officer / Doctor', color: 'text-teal-600 bg-teal-50' },
                            { icon: 'ri-government-line', label: 'District Health Officer', color: 'text-amber-600 bg-amber-50' },
                            { icon: 'ri-building-4-line', label: 'State Health Authority', color: 'text-red-600 bg-red-50' },
                          ].map(r => (
                            <div key={r.label} className="flex items-center gap-3 px-3 py-2.5 rounded-xl border border-slate-100 bg-slate-50">
                              <div className={`w-7 h-7 rounded-lg ${r.color} flex items-center justify-center flex-shrink-0`}>
                                <i className={`${r.icon} text-sm`}></i>
                              </div>
                              <span className="text-xs font-semibold text-slate-700">{r.label}</span>
                              <i className="ri-arrow-right-s-line text-slate-300 ml-auto"></i>
                            </div>
                          ))}
                        </div>

                        <button
                          type="button"
                          onClick={() => navigate('/auth/register')}
                          className="w-full py-3.5 rounded-xl text-sm font-black text-white tracking-wide
                            transition-all hover:opacity-90 active:scale-[.98]
                            flex items-center justify-center gap-2 shadow-lg shadow-[#003366]/20"
                          style={{ background: 'linear-gradient(135deg,#003366,#004aad)' }}>
                          <i className="ri-arrow-right-circle-line"></i>
                          Start Registration Process
                        </button>
                        <p className="text-center text-[10px] text-slate-400">
                          You will be asked to select your role and fill a tailored form
                        </p>
                      </div>
                    )}
                  </>
                )}

              </div>
            </div>

            {/* Footer links */}
            <div className="mt-5 text-center text-[10px] text-slate-400 space-y-1">
              <p>Authorized personnel only. Unauthorized access is punishable under the IT Act, 2000.</p>
              <p className="flex justify-center gap-4">
                <span className="cursor-pointer hover:text-[#004aad] underline">Privacy Policy</span>
                <span className="cursor-pointer hover:text-[#004aad] underline">Terms of Service</span>
                <span className="cursor-pointer hover:text-[#004aad] underline">Help & Support</span>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
