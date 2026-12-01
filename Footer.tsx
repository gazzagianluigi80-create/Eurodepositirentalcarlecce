import React from 'react';
import { COMPANY_INFO } from '../data/rentalData';
import { Phone, MessageCircle, MapPin, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#06080c] border-t border-slate-900 py-12 pb-24 sm:pb-12 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          <div className="flex flex-col">
            <span className="font-extrabold text-base text-white tracking-tight">
              EURODEPOSITI RENTAL CAR
            </span>
            <p className="text-[11px] text-amber-400 font-medium">
              Noleggio Auto Facile Veloce · Mirko · Lecce
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-400">
            <a href="#vantaggi" className="hover:text-amber-400 transition-colors">I Vantaggi</a>
            <a href="#flotta" className="hover:text-amber-400 transition-colors">La Flotta</a>
            <a href="#preventivo" className="hover:text-amber-400 transition-colors">Calcola Preventivo</a>
            <a href="#salento" className="hover:text-amber-400 transition-colors">Zone di Consegna</a>
            <a href="#faq" className="hover:text-amber-400 transition-colors">Domande Frequenti</a>
            <a href="#contatti" className="hover:text-amber-400 transition-colors">Contatti</a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-slate-200 hover:text-white border border-slate-800 flex items-center gap-1.5 font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-600">
          <p>
            © {new Date().getFullYear()} EURODEPOSITI RENTAL CAR · {COMPANY_INFO.city}, {COMPANY_INFO.region}. Tutti i diritti riservati.
          </p>
          <p className="flex items-center gap-1">
            <span>Sito web leggero & ottimizzato per dispositivi mobili</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
