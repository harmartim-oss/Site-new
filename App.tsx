import React, { useState, useEffect } from 'react';
import { SERVICES, PUBLICATIONS, BUSINESS_NAME, CONTACT_EMAIL, CONTACT_PHONE } from './constants';
import { Navbar, Hero, Logo, ScrollToTop } from './components/UI';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', objectives: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Strategic Inquiry: ${formData.name}`);
    const body = encodeURIComponent(`Project Objectives:\n${formData.objectives}\n\nFrom: ${formData.name} (${formData.email})`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar scrolled={scrolled} />
      <ScrollToTop />
      
      <main>
        <Hero />

        {/* Credentials Ribbon */}
        <div className="bg-slate-50 border-y border-slate-100 py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-70">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2"><i className="fa-solid fa-graduation-cap text-blue-600"></i> JD • MBA • LLM • M.ENG</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2"><i className="fa-solid fa-certificate text-blue-600"></i> CAPP & CIPP/C</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2"><i className="fa-solid fa-gavel text-blue-600"></i> Supreme Court Counsel</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] flex items-center gap-2"><i className="fa-solid fa-shield-halved text-blue-600"></i> LSO Barrister & Solicitor</span>
            </div>
          </div>
        </div>

        {/* Methodology */}
        <section id="about" className="py-24 md:py-32 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <h4 className="text-blue-600 text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-blue-600"></span> The Synthesis Advantage
              </h4>
              <h2 className="text-4xl md:text-5xl font-bold serif leading-tight mb-8">Bridging technical complexity and legal rigor.</h2>
              <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Most consultants see a problem through one lens. I provide a multidimensional synthesis—integrating <strong>engineering precision</strong>, <strong>business intelligence</strong>, and <strong>legal advocacy</strong> to advance objectives in highly regulated landscapes.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <i className="fa-solid fa-brain text-blue-600 text-2xl mb-4 block"></i>
                  <h5 className="font-bold mb-3">Interdisciplinary Logic</h5>
                  <p className="text-sm text-slate-500 leading-relaxed">Solutions that satisfy the board, the regulators, and the engineers simultaneously.</p>
                </div>
                <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <i className="fa-solid fa-map-location-dot text-blue-600 text-2xl mb-4 block"></i>
                  <h5 className="font-bold mb-3">Regional Hub, Global View</h5>
                  <p className="text-sm text-slate-500 leading-relaxed">Based in Northern Ontario with the capacity to serve international digital and industrial interests.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=800" alt="Professional Consultation" className="rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000 object-cover aspect-[4/5]" />
              <div className="absolute -bottom-8 -left-8 bg-slate-900 text-white p-10 rounded-3xl shadow-2xl max-w-xs hidden md:block">
                <p className="text-base italic font-light">"Strategy is the art of closing the gap between reality and intention through synthesis."</p>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Areas */}
        <section id="services" className="py-24 md:py-32 bg-slate-900 text-white rounded-[4rem] mx-4 md:mx-10 my-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="max-w-3xl mb-20">
              <h2 className="text-4xl md:text-6xl font-bold serif mb-8">Strategic Pillars.</h2>
              <p className="text-slate-400 text-xl leading-relaxed">Integrated advisory services designed for the unique pressures of the 21st-century enterprise.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-10">
              {SERVICES.map((service, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-sm p-12 rounded-[2.5rem] border border-white/10 hover:border-blue-500/50 transition-all flex flex-col h-full group">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-2xl flex items-center justify-center text-2xl mb-10 group-hover:scale-110 transition-transform">
                    <i className={`fa-solid ${service.icon}`}></i>
                  </div>
                  <h3 className="text-3xl font-bold mb-6 serif">{service.title}</h3>
                  <p className="text-slate-400 leading-relaxed mb-10 flex-grow text-lg">{service.description}</p>
                  <ul className="space-y-4 mb-10">
                    {service.benefits.map((b, i) => (
                      <li key={i} className="text-sm flex gap-4 text-slate-300">
                        <i className="fa-solid fa-chevron-right text-blue-500 mt-1 text-[10px]"></i>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3 pt-6 border-t border-white/5">
                    {service.tags.map(t => <span key={t} className="text-[10px] font-bold uppercase tracking-[0.2em] bg-white/10 px-4 py-1.5 rounded-full text-slate-300">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Publications */}
        <section id="insights" className="py-24 md:py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-10">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-5xl font-bold serif mb-6">Thought Leadership.</h2>
                <p className="text-slate-500 text-lg">Academic and policy contributions addressing the convergence of law, finance, and technology.</p>
              </div>
              <a href="https://www.linkedin.com/in/tim-harmar-jd-mba-llm-m-eng-capp-cipp-c-71954546/" target="_blank" rel="noopener noreferrer" className="bg-slate-50 hover:bg-slate-100 px-8 py-4 rounded-xl text-slate-900 font-bold uppercase tracking-widest text-[11px] transition-all flex items-center gap-3">
                View Portfolio <i className="fa-solid fa-arrow-right text-blue-600"></i>
              </a>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {PUBLICATIONS.map((pub, i) => (
                <a key={i} href={pub.link || "#"} target="_blank" rel="noopener noreferrer" className="p-10 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all flex flex-col h-full border-b-4 border-b-transparent hover:border-b-blue-600">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mb-6 block">{pub.date} • {pub.outlet}</span>
                  <h3 className="text-xl font-bold serif mb-6 leading-snug">{pub.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-8 flex-grow">{pub.summary}</p>
                  <div className="flex items-center gap-2 text-blue-600">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Read Article</span>
                    <i className="fa-solid fa-arrow-right-long"></i>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 md:py-40 bg-slate-50">
          <div className="max-w-4xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-6xl font-bold serif mb-8">Secure Strategic Counsel.</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">I invite inquiries regarding complex legal advocacy, privacy governance, or cybersecurity policy engineering.</p>
            </div>
            <form onSubmit={handleFormSubmit} className="bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl border border-slate-100 relative overflow-hidden">
              <div className="relative z-10">
                <div className="grid md:grid-cols-2 gap-10 mb-10">
                  <div>
                    <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Name</label>
                    <input type="text" id="name" value={formData.name} onChange={handleInputChange} required className="w-full border-b-2 border-slate-100 py-4 focus:border-blue-600 outline-none transition-all text-lg font-medium" />
                  </div>
                  <div>
                    <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Email</label>
                    <input type="email" id="email" value={formData.email} onChange={handleInputChange} required className="w-full border-b-2 border-slate-100 py-4 focus:border-blue-600 outline-none transition-all text-lg font-medium" />
                  </div>
                </div>
                <div className="mb-14">
                  <label className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 block mb-3">Objectives</label>
                  <textarea id="objectives" rows={4} value={formData.objectives} onChange={handleInputChange} required className="w-full border-b-2 border-slate-100 py-4 focus:border-blue-600 outline-none transition-all resize-none text-lg font-medium"></textarea>
                </div>
                <button type="submit" className="w-full py-6 bg-slate-900 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-xl tracking-[0.3em] text-xs flex items-center justify-center gap-4">
                  {isSubmitted ? 'Sent' : 'Initiate Consultation'}
                  <i className="fa-solid fa-paper-plane"></i>
                </button>
              </div>
            </form>
            <div className="mt-20 flex flex-wrap justify-center gap-12 text-slate-500 text-sm font-semibold tracking-wide">
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-blue-600 transition-colors flex items-center gap-3"><i className="fa-solid fa-envelope text-blue-600"></i> {CONTACT_EMAIL}</a>
              <a href={`tel:${CONTACT_PHONE}`} className="hover:text-blue-600 transition-colors flex items-center gap-3"><i className="fa-solid fa-phone text-blue-600"></i> {CONTACT_PHONE}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-24 border-t border-slate-100 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <Logo />
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400 text-center md:text-right leading-loose">
            © {new Date().getFullYear()} {BUSINESS_NAME}<br/>
            Barrister & Solicitor • Ontario, Canada
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;