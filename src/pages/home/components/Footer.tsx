import { useNavigate } from 'react-router-dom';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-gradient-to-br from-slate-900 to-blue-950 text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
          <div className="bg-gradient-to-r from-teal-500/20 to-blue-500/20 border border-teal-500/30 rounded-3xl p-8 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Ready to protect your community?
              </h3>
              <p className="text-white/60">
                Join India's first AI-powered disease surveillance network
              </p>
            </div>
            <div className="flex flex-wrap gap-3 flex-shrink-0">
              <button
                onClick={() => navigate('/report-symptoms')}
                className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="ri-heart-pulse-line mr-2" />
                Report Symptoms
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-6 py-3 bg-white/10 border border-white/20 text-white rounded-xl font-semibold text-sm hover:bg-white/20 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="ri-login-box-line mr-2" />
                Official Login
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl flex items-center justify-center">
                <i className="ri-heart-pulse-line text-white text-base" />
              </div>
              <h3 className="text-base font-bold">Smart Health</h3>
            </div>
            <p className="text-white/55 text-sm leading-relaxed mb-4">
              AI-powered disease surveillance &amp; early warning system for rural, tribal, and remote communities across India.
            </p>
            <div className="flex items-center gap-2 text-sm">
              <span>🇮🇳</span>
              <span className="text-white/50">भारत सरकार की पहल</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/50 mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Report Symptoms', path: '/report-symptoms' },
                { label: 'View Analytics', path: '/analytics' },
                { label: 'Health Alerts', path: '/alerts' },
                { label: 'Health Education', path: '/education' },
                { label: 'Official Login', path: '/login' },
              ].map((link) => (
                <li key={link.path}>
                  <button
                    onClick={() => navigate(link.path)}
                    className="text-white/60 hover:text-white transition-colors text-sm cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/50 mb-4">Contact &amp; Support</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <i className="ri-phone-line text-teal-400 mt-0.5" />
                <div>
                  <p className="text-white/50">Helpline (Toll-Free)</p>
                  <p className="text-white font-semibold">1800-XXX-XXXX</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <i className="ri-mail-line text-teal-400 mt-0.5" />
                <div>
                  <p className="text-white/50">Email Support</p>
                  <p className="text-white font-semibold text-xs">support@healthsurveillance.gov.in</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm">
                <i className="ri-time-line text-teal-400 mt-0.5" />
                <div>
                  <p className="text-white/50">Available 24/7</p>
                  <p className="text-white/40 text-xs">Emergency health support</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Privacy */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/50 mb-4">Data Privacy &amp; Ethics</h3>
            <ul className="space-y-2.5">
              {[
                { icon: 'ri-shield-check-line', label: 'HIPAA Compliant' },
                { icon: 'ri-lock-line', label: 'End-to-End Encryption' },
                { icon: 'ri-user-settings-line', label: 'User Data Protection' },
                { icon: 'ri-file-shield-line', label: 'Ethical AI Practices' },
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm">
                  <i className={`${item.icon} text-green-400`} />
                  <span className="text-white/60">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/10 pt-8 mb-8">
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10 flex items-start gap-3">
            <i className="ri-information-line text-yellow-400 text-xl flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white text-sm mb-1">Disclaimer — Pilot/Demo Phase</p>
              <p className="text-white/50 text-xs leading-relaxed">
                This system is currently in pilot/demo phase. All data, predictions, and metrics shown are for demonstration and evaluation purposes. Medical decisions should always be made in consultation with qualified healthcare professionals.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2026 Smart Community Health Surveillance System. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Terms of Service', 'Privacy Policy', 'Accessibility'].map((item) => (
              <button key={item} className="text-white/40 hover:text-white/70 text-sm transition-colors cursor-pointer">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
