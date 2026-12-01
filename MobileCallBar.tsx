import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/rentalData';

export const MobileCallBar: React.FC = () => {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0c1017]/95 backdrop-blur-md border-t border-amber-500/30 p-2.5 px-4 shadow-2xl">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
          className="py-3 text-xs font-black text-slate-950 bg-amber-400 active:bg-amber-500 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-amber-500/20"
        >
          <Phone className="w-4 h-4 fill-slate-950 shrink-0" />
          <span>Chiama Mirko</span>
        </a>

        <a
          href={`https://wa.me/${COMPANY_INFO.phoneInternational}?text=Ciao%20Mirko,%20vorrei%20informazioni%20sul%20noleggio%20auto%20a%20Lecce`}
          target="_blank"
          rel="noopener noreferrer"
          className="py-3 text-xs font-black text-white bg-emerald-600 active:bg-emerald-700 rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-emerald-900/30"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
