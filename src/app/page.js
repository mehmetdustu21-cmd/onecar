"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, ShieldAlert, Sparkles, Layers, Phone, MapPin, Clock, Globe, HelpCircle } from 'lucide-react';
import { translations } from '../components/Translations';
import CarScene from '../components/CarScene';

export default function Home() {
  const [lang, setLang] = useState('EN');
  const [activeService, setActiveService] = useState('ppf');

  const t = translations[lang];

  const whatsappNumber = "905000000000"; // Replace with real phone number
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hello%20One%20Car%20Care!%20I%20would%20like%20to%20get%20a%20quote%20for%20my%20vehicle.`;
  const mapsUrl = "https://maps.google.com"; // Replace with your exact verified link

  return (
    <div className={`min-h-screen bg-brand-black text-white relative ${lang === 'AR' ? 'text-right' : 'text-left'}`} dir={lang === 'AR' ? 'rtl' : 'ltr'}>
      
      {/* FLOATING HEADER / LANGUAGE SELECTOR */}
      <header className="fixed top-0 left-0 w-full z-50 bg-brand-black/80 backdrop-blur-md border-b border-brand-gold/20 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 space-x-reverse">
          <span className="text-xl font-bold tracking-wider text-brand-gold">ONE CAR CARE</span>
          <span className="text-xs bg-brand-gold/10 text-brand-gold px-2 py-0.5 border border-brand-gold/30 rounded font-mono">STUDIO</span>
        </div>
        
        <div className="flex items-center space-x-2 bg-brand-dark px-2 py-1 rounded-full border border-white/10">
          {['EN', 'TR', 'AR'].map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all duration-300 ${
                lang === l ? 'bg-brand-gold text-brand-black shadow-lg shadow-brand-gold/20' : 'text-white hover:text-brand-gold'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      {/* HERO SECTION WITH 3D CANVAS INTERACTION */}
      <section className="pt-28 lg:pt-24 min-h-[90vh] grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 lg:px-16 items-center relative hexagon-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-black/40 to-brand-black pointer-events-none" />
        
        {/* Texts */}
        <div className="lg:col-span-5 space-y-6 z-10">
          <div className="inline-flex items-center space-x-2 bg-brand-gold/10 border border-brand-gold/30 px-3 py-1 rounded-full text-brand-gold text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 mr-1" />
            <span>KÜÇÜKÇEKMECE / ISTANBUL</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black tracking-tight leading-tight">
            {t.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-goldLight">ONE</span>
          </h1>
          <p className="text-brand-muted text-sm lg:text-lg font-medium tracking-wide">
            {t.subtitle}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-brand-gold hover:bg-brand-goldDark text-brand-black font-bold px-6 py-3.5 rounded-xl transition-all duration-300 transform hover:-translate-y-0.5">
              <Phone className="w-4 h-4" />
              <span>{t.cta_whatsapp}</span>
            </a>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 bg-brand-dark hover:bg-white/5 text-white border border-white/20 font-semibold px-6 py-3.5 rounded-xl transition-all duration-300">
              <MapPin className="w-4 h-4 text-brand-gold" />
              <span>{t.cta_directions}</span>
            </a>
          </div>
        </div>

        {/* Interactive 3D Studio Canvas Area */}
        <div className="lg:col-span-7 h-[400px] lg:h-[600px] w-full bg-brand-dark/40 border border-white/5 rounded-3xl relative p-4 overflow-hidden shadow-2xl backdrop-blur-sm group">
          <div className="absolute top-4 left-4 z-20 pointer-events-none">
            <p className="text-xs text-brand-gold/70 uppercase tracking-widest font-mono">3D INTERACTIVE VIEW</p>
            <p className="text-[10px] text-brand-muted">Rotate & switch tabs below to visualize protection layers</p>
          </div>
          
          <CarScene activeService={activeService} />

          {/* Canvas tab switches */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 bg-brand-black/90 p-1.5 border border-white/10 rounded-2xl flex space-x-1">
            <button onClick={() => setActiveService('ppf')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeService === 'ppf' ? 'bg-brand-gold text-brand-black' : 'text-white hover:bg-white/5'}`}>PPF</button>
            <button onClick={() => setActiveService('tint')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeService === 'tint' ? 'bg-brand-gold text-brand-black' : 'text-white hover:bg-white/5'}`}>TINT</button>
            <button onClick={() => setActiveService('wash')} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${activeService === 'wash' ? 'bg-brand-gold text-brand-black' : 'text-white hover:bg-white/5'}`}>VIP WASH</button>
          </div>
        </div>
      </section>

      {/* CORE FOCUSED SERVICES SECTION */}
      <section className="py-24 px-6 lg:px-16 bg-brand-dark/30 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white to-brand-muted">
            {lang === 'TR' ? 'HİZMETLERİMİZ' : lang === 'AR' ? 'خدماتنا الفاخرة' : 'OUR PREMIUM SERVICES'}
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* PPF Card */}
          <div className="bg-brand-dark p-8 rounded-3xl border border-white/5 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">{t.service_ppf}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{t.service_ppf_desc}</p>
            </div>
            <span className="text-[10px] tracking-wider font-mono text-brand-gold mt-6 block uppercase">PREMIUM PROTECTION</span>
          </div>

          {/* WINDOW TINT Card */}
          <div className="bg-brand-dark p-8 rounded-3xl border border-white/5 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">{t.service_tint}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{t.service_tint_desc}</p>
            </div>
            <span className="text-[10px] tracking-wider font-mono text-brand-gold mt-6 block uppercase">HEAT REJECTION</span>
          </div>

          {/* VIP WASH Card */}
          <div className="bg-brand-dark p-8 rounded-3xl border border-white/5 hover:border-brand-gold/40 transition-all duration-300 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">{t.service_wash}</h3>
              <p className="text-brand-muted text-sm leading-relaxed">{t.service_wash_desc}</p>
            </div>
            <span className="text-[10px] tracking-wider font-mono text-brand-gold mt-6 block uppercase">ABSOLUTE BRILLIANCE</span>
          </div>
        </div>
      </section>

      {/* WHY US / EXPAT REASSURANCE SECTION */}
      <section className="py-24 px-6 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight">{t.why_us}</h2>
            <p className="text-brand-muted leading-relaxed">{t.why_us_desc}</p>
            <div className="w-12 h-1 bg-brand-gold rounded-full" />
          </div>

          <div className="space-y-6">
            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                <Globe className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{t.reason_1_title}</h4>
                <p className="text-brand-muted text-sm mt-1">{t.reason_1_desc}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{t.reason_2_title}</h4>
                <p className="text-brand-muted text-sm mt-1">{t.reason_2_desc}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4 space-x-reverse">
              <div className="w-10 h-10 rounded-xl bg-brand-gold/10 flex items-center justify-center text-brand-gold shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{t.reason_3_title}</h4>
                <p className="text-brand-muted text-sm mt-1">{t.reason_3_desc}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REAL STUDIO SHOWCASE GALLERY BLOCK */}
      <section className="py-20 bg-brand-dark/20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 text-center space-y-4 mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight">{t.studio_title}</h2>
          <p className="text-brand-muted text-sm">{t.studio_subtitle}</p>
        </div>
        
        {/* Elegant showcase container wrapping the high illumination studio view provided */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden border border-brand-gold/30 shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent opacity-60 z-10" />
            <div className="aspect-[4/3] md:aspect-[16/10] bg-zinc-900 flex items-center justify-center relative">
              {/* Fallback styling for image mapping placeholder */}
              <div className="absolute inset-0 bg-cover bg-center opacity-90 transition-transform duration-700 group-hover:scale-105" style={{ backgroundImage: "url('/studio-garage.jpeg')" }}></div>
              <div className="absolute bottom-6 left-6 z-20 text-left px-4">
                <span className="text-xs font-mono text-brand-gold bg-brand-black/80 px-2.5 py-1 rounded-md border border-brand-gold/30">LATEST REAL TIME WORKSPACE ENVIRONMENT</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & MAP FOOTER BLOCK */}
      <footer className="bg-brand-dark border-t border-white/10 py-16 px-6 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-brand-gold">{t.contact_title}</h3>
            
            <div className="space-y-4 text-brand-muted text-sm">
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="w-5 h-5 text-brand-gold shrink-0" />
                <span>{t.address}</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Clock className="w-5 h-5 text-brand-gold shrink-0" />
                <span>{t.working_hours}</span>
              </div>
            </div>

            <div className="pt-4">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 bg-brand-gold hover:bg-brand-goldDark text-brand-black font-bold px-6 py-3 rounded-xl transition-all">
                <Phone className="w-4 h-4" />
                <span>{t.cta_whatsapp}</span>
              </a>
            </div>
          </div>

          {/* Simulated Premium Dark Map Container */}
          <div className="w-full h-[250px] rounded-2xl bg-brand-black border border-white/10 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute inset-0 opacity-20 hexagon-grid"></div>
            <MapPin className="w-8 h-8 text-brand-gold mb-2 animate-bounce" />
            <span className="text-xs font-semibold tracking-wider text-white z-10">ONE CAR CARE KÜÇÜKÇEKMECE</span>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 text-xs text-brand-gold underline z-10 group-hover:text-white transition-colors">
              Open Google Maps Location
            </a>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 text-center text-xs text-brand-muted">
          <p>© {new Date().getFullYear()} One Car Care Detailing Studio. All rights reserved.</p>
        </div>
      </footer>

    </div>
  );
}
