import React from 'react';
import { MapPin, Plane, Train, Home, CheckCircle2, Navigation } from 'lucide-react';

export const SalentoCoverage: React.FC = () => {
  const hubs = [
    {
      icon: Train,
      title: 'Stazione FS di Lecce',
      desc: 'Arrivi in treno (Frecciarossa o Italo)? Ti facciamo trovare la tua auto all uscita della stazione per partire subito verso la tua destinazione.'
    },
    {
      icon: Plane,
      title: 'Aeroporto di Brindisi (BDS)',
      desc: 'Servizio navetta o consegna dell auto su richiesta direttamente al terminal partenze/arrivi dell Aeroporto del Salento.'
    },
    {
      icon: Home,
      title: 'Hotel, B&B e Case Vacanza',
      desc: 'Alloggi in un residence o masseria a Lecce, Gallipoli, Otranto o Porto Cesareo? Concordiamo la consegna direttamente al tuo alloggio.'
    },
    {
      icon: Navigation,
      title: 'Spostamenti Salento & Mare',
      desc: 'Le nostre Fiat Panda sono l ideale per le strade litoranee, i vicoli dei borghi antichi e i parcheggi delle spiagge salentine.'
    }
  ];

  return (
    <section id="salento" className="py-16 md:py-24 bg-[#0c1017] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              Presenza Capillare a Lecce e nel Salento
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Consegna e Ritiro Dove Vuoi Tu
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Con <strong>Eurodepositi Rental Car</strong> non devi raggiungere sedi periferiche o perdere ore in code: il servizio è pensato per essere <em>facile e veloce</em> come promesso nel nostro volantino.
            </p>

            <div className="space-y-4 pt-2">
              {hubs.map((hub, idx) => {
                const Icon = hub.icon;
                return (
                  <div key={idx} className="flex items-start gap-4 p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
                    <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1">
                        {hub.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        {hub.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Visual / Cities list */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-linear-to-b from-slate-900 to-slate-950 border border-amber-500/20 p-8 relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[90px] rounded-full pointer-events-none" />

              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                Principali Destinazioni Servite in Puglia
              </h3>

              <p className="text-xs text-slate-400 mb-6">
                Copriamo la città di Lecce e le principali località turistiche e balneari:
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-medium text-slate-200">
                {[
                  'Lecce Centro Storico',
                  'Stazione Lecce FS',
                  'Aeroporto Brindisi',
                  'Porto Cesareo',
                  'Gallipoli',
                  'Otranto',
                  'Santa Maria di Leuca',
                  'Torre dell Orso',
                  'Pescoluse (Maldive)',
                  'Nardò & Santa Caterina',
                  'Maglie & Tricase',
                  'San Foca & Roca'
                ].map((loc, i) => (
                  <div key={i} className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span className="truncate">{loc}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300 flex items-center justify-between">
                <span>Hai una destinazione diversa?</span>
                <a
                  href="tel:3272871496"
                  className="font-bold underline text-white hover:text-amber-400"
                >
                  Chiedi a Mirko al 327 2871496
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
