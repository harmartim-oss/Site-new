import React, { useState, useEffect } from 'react';
import Logo from './Logo';

interface NavbarProps {
  scrolled: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ scrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${scrolled || mobileMenuOpen ? 'bg-white/95 backdrop-blur-xl shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-5 md:px-6 flex justify-between items-center">
        <Logo />
        
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center space-x-12 text-[11px] font-black uppercase tracking-[0.25em]">
          <a href="#services" className="text-slate-700 hover:text-blue-700 transition-all">Areas</a>
          <a href="#about" className="text-slate-700 hover:text-blue-700 transition-all">Credentials</a>
          <a href="#insights" className="text-slate-700 hover:text-blue-700 transition-all">Policy</a>
          <a href="#contact" className="px-10 py-4 bg-slate-900 text-white rounded-xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-600/20 active:scale-95">
            Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-slate-900 p-2 z-[110] relative focus:outline-none"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          <div className="w-6 h-5 relative flex flex-col justify-between overflow-hidden">
            <span className={`w-full h-0.5 bg-slate-900 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`w-full h-0.5 bg-slate-900 transition-all duration-300 ease-[cubic-bezier(0.2,0,0,1)] ${mobileMenuOpen ? 'opacity-0 -translate-x-full' : ''}`}></span>
            <span className={`w-full h-0.5 bg-slate-900 transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2.5' : ''}`}></span>
          </div>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`lg:hidden fixed inset-0 top-0 left-0 w-full h-screen bg-white transition-all duration-500 ease-[cubic-bezier(0.2,0,0,1)] z-[105] ${mobileMenuOpen ? 'translate-y-0 opacity-100 visible' : '-translate-y-4 opacity-0 invisible'}`}>
        <div className="flex flex-col h-full pt-32 pb-12 px-8 space-y-8 text-[14px] font-black uppercase tracking-[0.3em] text-center overflow-y-auto">
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 py-4 border-b border-slate-50 transition-all">Practice Areas</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 py-4 border-b border-slate-50 transition-all">Credentials</a>
          <a href="#insights" onClick={() => setMobileMenuOpen(false)} className="text-slate-800 py-4 border-b border-slate-50 transition-all">Publications</a>
          <div className="pt-8">
            <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="inline-block w-full py-7 bg-slate-900 text-white rounded-2xl shadow-2xl active:bg-blue-600 active:scale-95 transition-all">
              Book Consultation
            </a>
          </div>
          <div className="pt-12 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            Sault Ste. Marie • Global Reach
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;