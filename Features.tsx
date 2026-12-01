import React from 'react';
import { Calendar, MapPin, ShieldCheck, Clock, Sparkles, Fuel } from 'lucide-react';

export const Features: React.FC = () => {
  const features = [
    {
      icon: Calendar,
      title: 'Noleggio Breve e Lungo Termine',
      subtitle: 'Massima Flessibilità di Durata',
      description: 'Che tu abbia bisogno di un auto per un singolo giorno, un weekend al mare nel Salento, una o due settimane di vacanza o formule a lungo termine: tariffa chiara di € 40 al giorno con 130 km inclusi (€ 0,30/km extra).',
      points: ['Tariffa fissa € 40 al giorno', '130 km inclusi al giorno (€ 0,30/km oltre)', 'Proroghe facili con un messaggio WhatsApp']
    },
    {
      icon: MapPin,
      title: 'Consegna Disponibile su Richiesta',
      subtitle: 'Ti Portiamo l Auto Dove Vuoi',
      description: 'Dimentica le lunghe attese e le code chilometriche agli sportelli: concordiamo l orario e ti consegniamo l auto direttamente alla stazione ferroviaria di Lecce, in hotel, B&B o all Aeroporto di Brindisi.',
      points: ['Stazione Lecce FS puntuale all arrivo', 'Aeroporto del Salento Brindisi su richiesta', 'Consegna a domicilio o struttura turistica']
    },
    {
      icon: ShieldCheck,
      title: 'Auto Sicure e Sempre Controllate',
      subtitle: 'Massima Affidabilità Meccanica',
      description: 'Tutte le nostre vetture sono rigorosamente revisionate e tagliandate. Vengono sottoposte a check-up meccanico scrupoloso e sanificate a fondo prima di ogni singola consegna per farti viaggiare sereno.',
      points: ['Pneumatici controllati e in perfetto stato', 'Aria condizionata sempre efficiente', 'Interni sanificati e puliti']
    }
  ];

  return (
    <section id="vantaggi" className="py-16 md:py-24 bg-[#0a0e14] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            I 3 Punti di Forza del Volantino
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Perché Scegliere <span className="text-amber-400">Eurodepositi Rental Car</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Semplicità, trasparenza e contatto umano diretto con Mirko. Niente trappole contrattuali, solo auto pronte a partire.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 p-7 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-amber-500/5 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>

                  <p className="text-xs font-bold text-amber-400/90 uppercase tracking-wider mb-1">
                    {feat.subtitle}
                  </p>

                  <h3 className="text-xl font-bold text-white mb-3 leading-snug">
                    {feat.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed mb-6">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-2">
                  {feat.points.map((pt, pIdx) => (
                    <div key={pIdx} className="flex items-center gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
