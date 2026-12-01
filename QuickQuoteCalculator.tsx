import React, { useState } from 'react';
import { CARS_DATA, CarModel, COMPANY_INFO, PRICING_POLICY } from '../data/rentalData';
import { Calculator, Phone, MessageCircle, Gauge } from 'lucide-react';

interface QuickQuoteCalculatorProps {
  selectedCar: CarModel;
  onSelectCar: (car: CarModel) => void;
}

export const QuickQuoteCalculator: React.FC<QuickQuoteCalculatorProps> = ({
  selectedCar,
  onSelectCar
}) => {
  // Dates
  const today = new Date().toISOString().split('T')[0];
  const nextWeek = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

  const [startDate, setStartDate] = useState(today);
  const [endDate, setEndDate] = useState(nextWeek);
  const [location, setLocation] = useState('Sede Lecce');
  const [estimatedKmInput, setEstimatedKmInput] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [notes, setNotes] = useState('');

  // Calculate days
  const d1 = new Date(startDate);
  const d2 = new Date(endDate);
  const diffTime = Math.max(0, d2.getTime() - d1.getTime());
  const diffDays = Math.max(1, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));

  // Fixed daily rate of € 40/day and 130 km/day included
  const dailyRate = PRICING_POLICY.dailyRate;
  const baseRentalTotal = diffDays * dailyRate;
  const includedKmTotal = diffDays * PRICING_POLICY.includedKmPerDay;

  const parsedEstimatedKm = estimatedKmInput.trim() === '' ? includedKmTotal : Math.max(0, Number(estimatedKmInput) || 0);
  const extraKm = Math.max(0, parsedEstimatedKm - includedKmTotal);
  const extraKmCost = extraKm * PRICING_POLICY.extraKmCost;
  const estimatedTotal = baseRentalTotal + extraKmCost;

  const formatEuro = (val: number) =>
    val.toLocaleString('it-IT', { minimumFractionDigits: val % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });

  // Generate WhatsApp message
  const waText = encodeURIComponent(
    `Ciao Mirko! Vorrei verificare disponibilità per:\n` +
    `🚗 Auto: ${selectedCar.name} (${selectedCar.color})\n` +
    `📅 Dal: ${startDate} al ${endDate} (${diffDays} giorni × €${dailyRate}/g)\n` +
    `🛣️ Chilometri inclusi: ${includedKmTotal} km (130 km/g)\n` +
    (extraKm > 0
      ? `➕ Km stimati totali: ${parsedEstimatedKm} km (+${extraKm} km extra × €0,30 = €${formatEuro(extraKmCost)})\n`
      : '') +
    `📍 Luogo di ritiro: ${location}\n` +
    (customerName ? `👤 Nome: ${customerName}\n` : '') +
    (notes ? `📝 Note: ${notes}\n` : '') +
    `💰 Preventivo stimato sul sito: € ${formatEuro(estimatedTotal)}\n\nAttendo tua conferma, grazie!`
  );

  return (
    <section id="preventivo" className="py-16 md:py-24 bg-[#090d13] border-b border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900/90 border-2 border-amber-500/30 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="text-center space-y-2 mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              Preventivo Facile e Veloce
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Calcola il Costo del Tuo Noleggio
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Tariffa fissa <strong className="text-white">€ 40 / giorno</strong> con <strong className="text-white">130 km/giorno inclusi</strong> (€ 0,30 per ogni km extra).
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Left Column: Form inputs */}
            <div className="space-y-4">
              {/* Select Car */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  1. Scegli il Modello
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {CARS_DATA.map(c => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => onSelectCar(c)}
                      className={`p-2.5 rounded-xl border text-left transition-all ${
                        selectedCar.id === c.id
                          ? 'border-amber-400 bg-amber-500/10 text-white ring-1 ring-amber-400'
                          : 'border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: c.colorHex }}
                        />
                        <span className="text-[11px] font-bold text-slate-200 truncate">{c.color}</span>
                      </div>
                      <span className="text-[10px] text-slate-400 block">1.2 Benzina</span>
                      <span className="text-[10px] text-amber-400 block font-mono">€{c.pricePerDayStarting}/g</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    2. Data Inizio
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    min={today}
                    onChange={e => setStartDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    3. Data Fine
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    min={startDate}
                    onChange={e => setEndDate(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Delivery location & Estimated KM */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    4. Ritiro / Consegna
                  </label>
                  <select
                    value={location}
                    onChange={e => setLocation(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:ring-1 focus:ring-amber-500 focus:outline-hidden cursor-pointer"
                  >
                    <option value="Sede Lecce">Sede Lecce Città (Gratuito)</option>
                    <option value="Stazione Lecce FS">Stazione Ferroviaria Lecce (FS)</option>
                    <option value="Aeroporto di Brindisi">Aeroporto del Salento (Brindisi BDS)</option>
                    <option value="Consegna a Domicilio / B&B Salento">Consegna a Domicilio / B&B / Hotel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1 flex items-center justify-between">
                    <span>5. Km Previsti (Opz.)</span>
                    <span className="text-[10px] font-normal text-amber-400">Max {includedKmTotal} km incl.</span>
                  </label>
                  <div className="relative">
                    <Gauge className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="number"
                      min={0}
                      placeholder={`es. ${includedKmTotal}`}
                      value={estimatedKmInput}
                      onChange={e => setEstimatedKmInput(e.target.value)}
                      className="w-full pl-8 pr-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:ring-1 focus:ring-amber-500 font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Optional Name & Notes */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Il tuo Nome (Opzionale)
                  </label>
                  <input
                    type="text"
                    placeholder="es. Mario"
                    value={customerName}
                    onChange={e => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    Note / Richieste
                  </label>
                  <input
                    type="text"
                    placeholder="es. seggiolino bimbo"
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-950 border border-slate-800 rounded-lg text-white focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Price summary card & Direct CTA */}
            <div className="flex flex-col justify-between p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                  <span className="text-xs text-slate-400">Modello Selezionato:</span>
                  <div className="text-right">
                    <span className="text-xs font-bold text-amber-400 block">{selectedCar.name}</span>
                    <span className="text-[10px] text-slate-400 font-medium">Motore 1.2 Benzina</span>
                  </div>
                </div>

                <div className="space-y-2 py-3 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Durata Noleggio:</span>
                    <span className="font-mono font-semibold">{diffDays} {diffDays === 1 ? 'giorno' : 'giorni'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Tariffa Giornaliera:</span>
                    <span className="font-mono font-semibold">€ {dailyRate} / giorno</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Chilometri Inclusi:</span>
                    <span className="font-mono font-semibold text-emerald-400">{includedKmTotal} km (130 km/g)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Km Extra (€ 0,30/km):</span>
                    <span className={`font-mono font-semibold ${extraKm > 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                      {extraKm > 0 ? `+${extraKm} km (€ ${formatEuro(extraKmCost)})` : '€ 0 (€ 0,30/km oltre soglia)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Ritiro / Consegna:</span>
                    <span className="font-medium text-slate-200">{location}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-baseline justify-between">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Totale Stimato
                  </span>
                  <div className="text-right">
                    <span className="text-3xl font-black text-amber-400 font-mono">
                      € {formatEuro(estimatedTotal)}
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      Iva inclusa · +€ 0,30/km oltre {includedKmTotal} km
                    </span>
                  </div>
                </div>
              </div>

              {/* Direct Actions to Contact Mirko */}
              <div className="space-y-2.5">
                <a
                  href={`https://wa.me/${COMPANY_INFO.phoneInternational}?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 text-xs font-extrabold text-white bg-emerald-600 hover:bg-emerald-500 rounded-xl transition-all shadow-lg shadow-emerald-950/40 flex items-center justify-center gap-2 text-center"
                >
                  <MessageCircle className="w-4 h-4" />
                  Invia Richiesta su WhatsApp a Mirko
                </a>

                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  className="w-full py-3.5 text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all flex items-center justify-center gap-2 text-center"
                >
                  <Phone className="w-4 h-4 fill-slate-950" />
                  Chiama Direttamente: {COMPANY_INFO.phone}
                </a>

                <p className="text-[10px] text-center text-slate-500">
                  Parli direttamente con Mirko · Disponibilità confermata in pochi minuti
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
