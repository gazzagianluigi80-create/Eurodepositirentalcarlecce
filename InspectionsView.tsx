import React from 'react';
import { ShieldCheck, CheckCircle2, AlertTriangle, PenTool, Calendar, User, Eye } from 'lucide-react';
import { Inspection, Booking, RentalItem, Customer } from '../types/rental';
import { formatCurrency, formatDate } from '../utils/formatters';

interface InspectionsViewProps {
  inspections: Inspection[];
  bookings: Booking[];
  items: RentalItem[];
  customers: Customer[];
  onStartNewInspection: () => void;
  lang: 'it' | 'en';
}

export const InspectionsView: React.FC<InspectionsViewProps> = ({
  inspections,
  bookings,
  items,
  customers,
  onStartNewInspection,
  lang
}) => {
  const isIt = lang === 'it';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-500" />
            {isIt ? 'Archivio Verbali di Ispezione Digitale' : 'Inspection Slips & Damage Log'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            {isIt ? 'Riepilogo schede consegna, rilievi fotografici dei danni e firme dei clienti.' : 'Registered check-in and check-out inspection records with digital signatures.'}
          </p>
        </div>

        <button
          onClick={onStartNewInspection}
          className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors shadow-xs shrink-0"
        >
          {isIt ? '+ Nuova Ispezione Rapida' : '+ Quick Inspection'}
        </button>
      </div>

      {/* Inspections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {inspections.length === 0 ? (
          <div className="col-span-2 p-12 text-center text-xs text-slate-400 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
            {isIt ? 'Nessun verbale registrato al momento.' : 'No inspection records found.'}
          </div>
        ) : (
          inspections.map(insp => {
            const booking = bookings.find(b => b.id === insp.bookingId);
            const item = items.find(it => it.id === insp.itemId);
            const customer = customers.find(c => c.id === booking?.customerId);

            return (
              <div
                key={insp.id}
                className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {insp.type === 'pickup' 
                        ? (isIt ? 'Verbale Consegna (Check-out)' : 'Check-out Slip')
                        : (isIt ? 'Verbale Riconsegna (Check-in)' : 'Check-in Slip')}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      {insp.date}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-3">
                    {item && (
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-12 h-10 rounded-lg object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                        {item?.name || 'Mezzo Noleggiato'}
                      </h3>
                      <p className="text-xs text-slate-500 font-mono">
                        {item?.identifier} · {booking?.bookingCode}
                      </p>
                    </div>
                  </div>

                  {customer && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2">
                      {isIt ? 'Cliente:' : 'Customer:'} <strong>{customer.companyName || customer.fullName}</strong>
                    </p>
                  )}

                  {/* Metrics summary */}
                  <div className="grid grid-cols-3 gap-2 mt-3 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-xs">
                    <div>
                      <span className="text-[10px] text-slate-400 block">{isIt ? 'Km / Ore' : 'Odometer'}</span>
                      <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {insp.odometerReading}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">{isIt ? 'Carburante' : 'Fuel/Bat'}</span>
                      <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {insp.fuelOrBatteryLevel}%
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">{isIt ? 'Pulizia' : 'Cleanliness'}</span>
                      <span className="font-medium capitalize text-slate-800 dark:text-slate-200">
                        {insp.cleanlinessLevel === 'clean' ? (isIt ? 'Pulito' : 'Clean') : insp.cleanlinessLevel}
                      </span>
                    </div>
                  </div>

                  {/* Damage Pins summary */}
                  <div className="mt-3">
                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {isIt ? 'Danni Rilevati:' : 'Recorded Damages:'}
                    </span>
                    {insp.damageMarkers.length === 0 ? (
                      <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-1 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isIt ? 'Nessun danno o anomalia riscontrata.' : 'No damages recorded.'}
                      </p>
                    ) : (
                      <div className="space-y-1 mt-1">
                        {insp.damageMarkers.map((m, idx) => (
                          <div key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-center justify-between">
                            <span>· {m.description} ({m.view})</span>
                            <span className="font-mono text-rose-600 dark:text-rose-400 font-medium">{formatCurrency(m.estimatedCost)}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer with Inspector and Signature Preview */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div className="text-xs text-slate-500">
                    <span>{isIt ? 'Verificato da:' : 'Inspected by:'} {insp.inspectorName}</span>
                  </div>

                  {insp.customerSignature && (
                    <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                      <PenTool className="w-3.5 h-3.5" />
                      <span>{isIt ? 'Firmato digitalmente' : 'Signed'}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
