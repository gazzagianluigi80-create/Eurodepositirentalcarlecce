import React from 'react';
import { Phone, MessageCircle, MapPin, CheckCircle2, Calendar, ShieldCheck, ArrowDown } from 'lucide-react';
import { COMPANY_INFO } from '../data/rentalData';

interface HeroProps {
  onOpenFlyer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenFlyer }) => {
  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 border-b border-slate-800/80">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-amber-500/10 blur-[130px] pointer-events-none rounded-full" />
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-orange-600/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Headlines & Call to Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top Brand Subtitle Banner */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold tracking-wider uppercase">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Lecce · Servizio Noleggio Auto in Tutto il Salento</span>
            </div>

            {/* Main Headline verbatim from the flyer */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08]">
              NOLEGGIO AUTO <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 via-amber-300 to-amber-500">
                FACILE VELOCE
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Il tuo autonoleggio di fiducia a Lecce. Flotta Fiat Panda 1.2 benzina: affidabili, climatizzate e dai consumi ridottissimi. Consegna su richiesta ovunque desideri (Stazione FS, Aeroporto di Brindisi, B&B o a domicilio), a breve e lungo termine.
            </p>

            {/* The 3 Core Pillars in mini bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-slate-900/60 border border-slate-800 rounded-lg p-2.5">
                <Calendar className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Breve & Lungo Termine</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-slate-900/60 border border-slate-800 rounded-lg p-2.5">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Consegna su Richiesta</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200 bg-slate-900/60 border border-slate-800 rounded-lg p-2.5">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Auto Sempre Controllate</span>
              </div>
            </div>

            {/* High-Impact Contact Buttons (Direct call to Mirko & WhatsApp) */}
            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="px-6 py-4 text-sm font-extrabold text-slate-950 bg-linear-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 rounded-xl transition-all shadow-lg shadow-amber-500/25 flex items-center justify-center gap-2.5 group"
              >
                <Phone className="w-5 h-5 fill-slate-950 group-hover:scale-110 transition-transform" />
                <span>Chiama Mirko: {COMPANY_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${COMPANY_INFO.phoneInternational}?text=Ciao%20Mirko,%20ho%20visto%20il%20sito%20Eurodepositi%20e%20vorrei%20informazioni%20su%20un%20auto%20a%20noleggio`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2.5"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp Immediato</span>
              </a>
            </div>

            {/* Trust badge */}
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-amber-400 font-medium">
                <CheckCircle2 className="w-4 h-4" /> € 40/giorno · 130 km inclusi
              </span>
              <span>·</span>
              <span>€ 0,30/km extra</span>
              <span>·</span>
              <button
                onClick={onOpenFlyer}
                className="text-slate-400 hover:text-amber-400 underline transition-colors"
              >
                Visualizza Volantino Ufficiale
              </button>
            </div>
          </div>

          {/* Right Column: Visual of the 3 Panda Cars from the Flyer */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border-2 border-amber-500/30 bg-slate-900 shadow-2xl shadow-amber-500/10 group">
              {/* Actual image from the user's flyer asset */}
              <img
                src="/assets/aistudio/09670924-d7bc-4716-8365-fb677a2963a4_463ef87e.jpg"
                alt="Eurodepositi Rental Car Lecce - Volantino Ufficiale Mirko"
                className="w-full h-auto object-cover transform group-hover:scale-[1.02] transition-transform duration-500 cursor-pointer"
                onClick={onOpenFlyer}
              />

              <div className="absolute inset-x-0 bottom-0 p-4 bg-linear-to-t from-black via-black/80 to-transparent flex items-center justify-between">
                <div>
                  <p className="text-xs font-extrabold text-amber-400 tracking-wider uppercase">
                    Eurodepositi Rental Car
                  </p>
                  <p className="text-sm font-bold text-white">
                    Mirko · Tel. 327 2871496 · Lecce
                  </p>
                </div>
                <button
                  onClick={onOpenFlyer}
                  className="px-3 py-1.5 text-[11px] font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm"
                >
                  Ingrandisci
                </button>
              </div>
            </div>

            {/* Quick floating review badge */}
            <div className="hidden sm:flex absolute -bottom-5 -left-5 p-3.5 bg-slate-900/90 backdrop-blur-md border border-amber-500/40 rounded-xl shadow-xl items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-lg">
                ★
              </div>
              <div>
                <p className="text-xs font-bold text-white">100% Affidabilità Locale</p>
                <p className="text-[11px] text-slate-400">Contatto diretto con Mirko</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
