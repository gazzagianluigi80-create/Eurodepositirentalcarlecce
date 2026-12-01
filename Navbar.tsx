import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Menu, X, Car } from 'lucide-react';
import { COMPANY_INFO } from '../data/rentalData';

interface NavbarProps {
  onOpenFlyer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenFlyer }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0c1017]/95 backdrop-blur-md border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a href="#" className="flex flex-col whitespace-nowrap shrink-0 group">
          <div className="text-2xl font-black tracking-tight text-white flex items-center">
            <span className="text-amber-400">EURO</span>DEPOSITI
          </div>
          <div className="text-[10px] tracking-[0.25em] font-bold text-amber-400/90 uppercase -mt-1">
            Rental Car · Lecce
          </div>
        </a>

        {/* Zone 2: 4-5 concise single-line nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
          <a href="#vantaggi" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">
            I Vantaggi
          </a>
          <a href="#flotta" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">
            La Flotta
          </a>
          <a href="#preventivo" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">
            Calcola Preventivo
          </a>
          <a href="#salento" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">
            Zone di Consegna
          </a>
          <a href="#faq" className="hover:text-amber-400 transition-colors whitespace-nowrap shrink-0">
            Domande Frequenti
          </a>
          <button
            onClick={onOpenFlyer}
            className="text-xs text-amber-400 hover:text-amber-300 transition-colors underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Vedi Volantino
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action (Direct call to Mirko: 327 2871496) */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="px-4 py-2.5 text-xs font-bold text-slate-950 bg-linear-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 rounded-lg transition-all shadow-md shadow-amber-500/20 flex items-center gap-2 whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 fill-slate-950" />
            <span>Chiama Mirko {COMPANY_INFO.phone}</span>
          </a>
        </div>

        {/* Mobile menu hamburger */}
        <div className="flex sm:hidden items-center gap-2">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="p-2 text-slate-950 bg-amber-400 rounded-lg flex items-center justify-center"
            title="Chiama Mirko"
          >
            <Phone className="w-4 h-4 fill-slate-950" />
          </a>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile drop menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-amber-500/20 bg-[#0c1017] px-6 py-4 space-y-3">
          <a
            href="#vantaggi"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            I Nostri Vantaggi
          </a>
          <a
            href="#flotta"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            La Flotta
          </a>
          <a
            href="#preventivo"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            Calcola Preventivo
          </a>
          <a
            href="#salento"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            Zone di Consegna
          </a>
          <a
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-sm font-medium text-slate-200 py-1"
          >
            Domande Frequenti
          </a>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenFlyer(); }}
            className="block text-sm font-medium text-amber-400 py-1"
          >
            Visualizza Volantino Originale
          </button>

          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="w-full text-center py-2.5 text-xs font-bold text-slate-950 bg-amber-400 rounded-lg"
            >
              Chiama Mirko: {COMPANY_INFO.phone}
            </a>
            <a
              href={`https://wa.me/${COMPANY_INFO.phoneInternational}?text=Ciao%20Mirko,%20vorrei%20informazioni%20sul%20noleggio%20auto`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-2.5 text-xs font-bold text-white bg-emerald-600 rounded-lg flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              Scrivi su WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
