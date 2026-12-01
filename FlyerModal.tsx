import React from 'react';
import { X, Phone, MessageCircle, Download } from 'lucide-react';
import { COMPANY_INFO } from '../data/rentalData';

interface FlyerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FlyerModal: React.FC<FlyerModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative max-w-xl w-full bg-slate-900 rounded-2xl border-2 border-amber-500/40 p-4 shadow-2xl overflow-hidden my-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h3 className="font-extrabold text-white text-base">
              Volantino Ufficiale · EURODEPOSITI
            </h3>
            <p className="text-xs text-amber-400">
              Noleggio Auto Facile Veloce · Mirko Lecce
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* The original flyer image */}
        <div className="my-3 rounded-xl overflow-hidden border border-slate-800 bg-black flex items-center justify-center">
          <img
            src="/assets/aistudio/09670924-d7bc-4716-8365-fb677a2963a4_463ef87e.jpg"
            alt="Volantino Eurodepositi Rental Car Lecce"
            className="w-full max-h-[70vh] object-contain"
          />
        </div>

        {/* Quick action buttons */}
        <div className="pt-2 grid grid-cols-2 gap-3">
          <a
            href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
            className="py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg text-center flex items-center justify-center gap-1.5"
          >
            <Phone className="w-3.5 h-3.5 fill-slate-950" />
            Chiama: {COMPANY_INFO.phone}
          </a>

          <a
            href={`https://wa.me/${COMPANY_INFO.phoneInternational}?text=Ciao%20Mirko,%20ho%20visto%20il%20volantino%20Eurodepositi`}
            target="_blank"
            rel="noopener noreferrer"
            className="py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg text-center flex items-center justify-center gap-1.5"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            WhatsApp Mirko
          </a>
        </div>
      </div>
    </div>
  );
};
