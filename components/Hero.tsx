import React from 'react';
import Logo from './Logo';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[95vh] md:min-h-[85vh] lg:min-h-[90vh] flex items-center pt-32 pb-24 md:pt-32 md:pb-16 px-5 md:px-6 overflow-hidden bg-white">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-white/50 to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-full md:w-[85%] h-full opacity-[0.1] md:opacity-[0.12] blur-3xl -z-10 pointer-events-none scale-110">
          <img 
            src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=2000" 
            alt="Northern Ontario Landscape" 
            className="w-full h-full object-cover grayscale brightness-125"
          />
        </div>
        <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-blue-50/20 -skew-x-12 transform origin-bottom-right translate-x-1/4"></div>
      </div>
      
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-20 w-full">
        <div className="flex-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-5 mb-10">
            <div className="flex items-center bg-blue-50 border border-blue-100 rounded-full px-6 py-2.5">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse mr-3"></span>
              <span className="text-blue-800 text-[10px] md:text-xs font-black uppercase tracking-[0.3em]">Northern Ontario Hub • Global Impact</span>
            </div>
          </div>
          
          <h1 className="text-5xl xs:text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-bold text-slate-900 leading-[0.95] mb-12 serif tracking-tighter text-balance">
            Strategic <br className="hidden xs:block"/>
            Advisory. <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-950 via-blue-900 to-slate-900 italic pb-2 block sm:inline-block">Synthesized.</span>
          </h1>
          
          <p className="text-xl md:text-2xl lg:text-3xl text-slate-500 leading-relaxed mb-16 max-w-2xl mx-auto lg:mx-0 font-light tracking-tight px-2 md:px-0 text-balance">
            Multi-dimensional advisory at the intersection of <span className="text-slate-950 font-bold">Business</span>, <span className="text-slate-950 font-bold">Law</span>, <span className="text-slate-950 font-bold">Privacy</span>, and <span className="text-slate-950 font-bold">Cybersecurity</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 md:gap-8 justify-center lg:justify-start px-4 md:px-0">
            <a href="#contact" className="w-full sm:w-auto px-14 py-7 bg-slate-900 text-white font-black rounded-2xl hover:bg-blue-700 transition-all shadow-2xl flex items-center justify-center gap-6 group text-[11px] md:text-xs tracking-widest uppercase active:scale-[0.97]">
              Initiate Consultation <i className="fa-solid fa-arrow-right-long group-hover:translate-x-3 transition-transform text-blue-400"></i>
            </a>
            <a href="#services" className="w-full sm:w-auto px-14 py-7 bg-white text-slate-950 border-2 border-slate-100 font-black rounded-2xl hover:bg-slate-50 transition-all shadow-lg flex items-center justify-center gap-6 text-[11px] md:text-xs tracking-widest uppercase active:scale-[0.97]">
              Explore Pillars
            </a>
          </div>
        </div>
        
        <div className="flex-1 relative hidden lg:block">
          <div className="relative">
            <div className="absolute -inset-24 bg-blue-50/50 rounded-full mix-blend-multiply opacity-50 blur-[120px] animate-pulse"></div>
            <div className="relative flex flex-col items-center">
              <div className="p-20 bg-white border border-slate-50 shadow-[0_60px_150px_-30px_rgba(0,0,0,0.1)] rounded-[6rem] transform hover:-rotate-1 transition-transform duration-1000">
                <Logo />
                <div className="mt-16 pt-16 border-t border-slate-100 flex flex-col gap-10">
                  <div className="flex items-center gap-6">
                    <div className="w-3 h-3 rounded-full bg-blue-600 shadow-sm shadow-blue-400"></div>
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Policy Synthesis</span>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="w-3 h-3 rounded-full bg-slate-200"></div>
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-400">Integrated Advisory</span>
                  </div>
                </div>
              </div>
              <div className="mt-16 text-center">
                 <p className="text-[11px] font-black text-slate-300 uppercase tracking-[0.8em] mb-3">Regional Operations</p>
                 <p className="text-sm italic text-slate-400 font-light tracking-wide">Sault Ste. Marie • Ontario • International Reach</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;