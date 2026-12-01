import React from 'react';
import { CARS_DATA, CarModel, COMPANY_INFO } from '../data/rentalData';
import { Users, DoorClosed, Fuel, Check, Phone, MessageCircle, Sparkles } from 'lucide-react';

interface FleetSectionProps {
  onSelectCarForQuote: (car: CarModel) => void;
}

export const FleetSection: React.FC<FleetSectionProps> = ({ onSelectCarForQuote }) => {
  return (
    <section id="flotta" className="py-16 md:py-24 bg-[#0c1017] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              La Nostra Flotta a Lecce · Motore 1.2 Benzina
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Fiat Panda 1.2 Benzina
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Le tre Fiat Panda del nostro volantino (Bianca, Arancione e Nera): tutte con la collaudata motorizzazione 1.2 benzina, agili nel traffico, con aria condizionata e consumi contenuti.
            </p>
          </div>

          <div className="text-left md:text-right">
            <span className="text-xs text-slate-400 block">Tariffa trasparente</span>
            <span className="text-3xl font-black text-amber-400">€ 40</span>
            <span className="text-xs text-slate-400"> / giorno</span>
            <span className="block text-[11px] text-slate-300 mt-0.5">
              130 km/giorno inclusi · € 0,30/km extra
            </span>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CARS_DATA.map(car => (
            <div
              key={car.id}
              className="rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 overflow-hidden shadow-xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Header with Color Tag & Badge */}
                <div className="p-5 pb-3 flex items-start justify-between gap-2 border-b border-slate-800/60">
                  <div>
                    <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider block">
                      {car.badge}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      {car.name}
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 border border-slate-700 text-[11px] text-slate-300">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: car.colorHex }}
                    />
                    <span>{car.color}</span>
                  </div>
                </div>

                {/* Car Spec Strip */}
                <div className="grid grid-cols-3 divide-x divide-slate-800 border-b border-slate-800 text-center py-3 text-xs text-slate-400 bg-slate-950/40">
                  <div className="flex items-center justify-center gap-1">
                    <Fuel className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold text-slate-200">1.2 Benzina</span>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-500" />
                    <span>{car.seats} Posti</span>
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <DoorClosed className="w-3.5 h-3.5 text-slate-500" />
                    <span>{car.doors} Porte</span>
                  </div>
                </div>

                {/* Features & Description */}
                <div className="p-5 space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {car.description}
                  </p>

                  <div className="space-y-1.5 pt-1">
                    {car.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price & Action Footer */}
              <div className="p-5 pt-3 border-t border-slate-800/80 bg-slate-950/40">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-xs text-slate-400">Tariffa giornaliera</span>
                  <div>
                    <span className="text-2xl font-black text-amber-400 font-mono">€ {car.pricePerDayStarting}</span>
                    <span className="text-xs text-slate-400"> / giorno</span>
                  </div>
                </div>
                <p className="text-[11px] text-slate-400 text-right mb-4">
                  Max 130 km/giorno · oltre: € 0,30/km
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => onSelectCarForQuote(car)}
                    className="w-full py-2.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors text-center"
                  >
                    Calcola Preventivo
                  </button>

                  <a
                    href={`https://wa.me/${COMPANY_INFO.phoneInternational}?text=Ciao%20Mirko,%20vorrei%20prenotare%20la%20${encodeURIComponent(car.name)}%20(${encodeURIComponent(car.color)})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
