import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const navLinks = [
  { label: 'Problem', href: '#problem' },
  { label: 'Solution', href: '#overview' },
  { label: 'How It Works', href: '#workflow' },
  { label: 'Roles', href: '#user-roles' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100'
          : 'bg-transparent'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div
            className="flex items-center gap-3 cursor-pointer select-none"
            onClick={() => navigate('/')}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-blue-600 rounded-xl flex items-center justify-center shadow-md">
              <i className="ri-heart-pulse-line text-xl text-white" />
            </div>
            <div>
              <p className={`text-base font-bold leading-tight ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
                Smart Health
              </p>
              <p className={`text-xs leading-tight ${isScrolled ? 'text-gray-500' : 'text-white/70'}`}>
                Surveillance System
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-sm font-medium transition-colors cursor-pointer ${isScrolled
                    ? 'text-gray-600 hover:text-teal-600'
                    : 'text-white/80 hover:text-white'
                  }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => navigate('/login')}
              className="ml-2 px-5 py-2.5 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl text-sm font-semibold hover:shadow-lg hover:shadow-teal-500/30 hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
            >
              Login / Dashboard
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden text-2xl transition-colors ${isScrolled ? 'text-gray-900' : 'text-white'}`}
          >
            <i className={isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-teal-50 hover:text-teal-700 rounded-xl transition-colors text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2">
              <button
                onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}
                className="block w-full px-4 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 text-white rounded-xl text-sm font-semibold text-center"
              >
                Login / Dashboard
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
