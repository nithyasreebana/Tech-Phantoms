import { useNavigate } from 'react-router-dom';

export default function Hero() {
  const navigate = useNavigate();

  const stats = [
    { value: '7–10', label: 'Days Early Warning', icon: 'ri-time-line' },
    { value: '5', label: 'User Roles', icon: 'ri-team-line' },
    { value: '3', label: 'Alert Channels', icon: 'ri-notification-3-line' },
    { value: '100%', label: 'Offline Capable', icon: 'ri-wifi-off-line' },
  ];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-teal-900 pt-20">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-teal-500/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/10 rounded-full blur-[150px]" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
              <span className="text-base">🇮🇳</span>
              <span className="text-sm font-medium text-white/90">
                Government of India Initiative · भारत सरकार की पहल
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-4">
              <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight">
                AI-Powered{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
                  Disease Surveillance
                </span>{' '}
                &amp; Early Warning System
              </h1>
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed max-w-xl">
                Protecting rural, tribal, and remote communities across India with predictive health intelligence — detecting outbreaks <strong className="text-white/90">7–10 days before they spread</strong>.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/report-symptoms')}
                className="flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold text-base hover:shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="ri-heart-pulse-line text-lg" />
                Report Symptoms
              </button>
              <button
                onClick={() => {
                  const el = document.getElementById('workflow');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="flex items-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur-sm border border-white/25 text-white rounded-xl font-semibold text-base hover:bg-white/20 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="ri-play-circle-line text-lg" />
                How It Works
              </button>
              <button
                onClick={() => navigate('/login')}
                className="flex items-center gap-2 px-7 py-3.5 bg-white text-slate-900 rounded-xl font-semibold text-base hover:bg-white/90 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="ri-login-box-line text-lg" />
                Login / Dashboard
              </button>
            </div>
          </div>

          {/* Right — Visual Panel */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md">
              {/* Main card */}
              <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-xl flex items-center justify-center">
                    <i className="ri-heart-pulse-line text-white text-xl" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Live Surveillance</p>
                    <p className="text-white/50 text-xs">Telangana Region</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-green-400 text-xs font-medium">Active</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { icon: 'ri-heart-pulse-line', label: 'Health Reports', value: '1,284', color: 'text-teal-400', bg: 'bg-teal-500/20' },
                    { icon: 'ri-drop-line', label: 'Water Sensors', value: '342', color: 'text-cyan-400', bg: 'bg-cyan-500/20' },
                    { icon: 'ri-alarm-warning-line', label: 'Active Alerts', value: '3', color: 'text-orange-400', bg: 'bg-orange-500/20' },
                    { icon: 'ri-shield-check-line', label: 'Areas Safe', value: '97%', color: 'text-green-400', bg: 'bg-green-500/20' },
                  ].map((item, i) => (
                    <div key={i} className={`${item.bg} rounded-2xl p-4 border border-white/10`}>
                      <i className={`${item.icon} ${item.color} text-2xl mb-2 block`} />
                      <p className={`${item.color} text-xl font-bold`}>{item.value}</p>
                      <p className="text-white/50 text-xs mt-0.5">{item.label}</p>
                    </div>
                  ))}
                </div>

                {/* Risk bar */}
                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white/70 text-xs font-medium">Outbreak Risk Level</span>
                    <span className="text-green-400 text-xs font-semibold">LOW</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-[18%] bg-gradient-to-r from-green-400 to-teal-400 rounded-full" />
                  </div>
                  <p className="text-white/40 text-xs mt-2">Last updated: 2 minutes ago</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-gradient-to-br from-orange-500 to-red-500 text-white rounded-2xl px-4 py-2 shadow-xl text-sm font-bold">
                🚨 Early Alert Active
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white text-slate-800 rounded-2xl px-4 py-2 shadow-xl text-sm font-semibold flex items-center gap-2">
                <i className="ri-brain-line text-purple-600" />
                AI Prediction: 7 days
              </div>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="flex items-center gap-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/10 transition-colors"
            >
              <div className="w-10 h-10 bg-teal-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className={`${stat.icon} text-teal-300 text-xl`} />
              </div>
              <div>
                <p className="text-white font-bold text-xl leading-none">{stat.value}</p>
                <p className="text-white/50 text-xs mt-1">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#problem" className="flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors">
          <span className="text-xs font-medium">Scroll to explore</span>
          <i className="ri-arrow-down-line text-xl" />
        </a>
      </div>
    </section>
  );
}
