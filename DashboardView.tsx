import React from 'react';
import { 
  Key, Calendar, AlertTriangle, ShieldCheck, ArrowUpRight, 
  ArrowDownLeft, Clock, CheckCircle2, TrendingUp, Layers, Plus, 
  ChevronRight, Truck, FileText
} from 'lucide-react';
import { Booking, Customer, RentalItem } from '../types/rental';
import { formatCurrency, formatDate } from '../utils/formatters';

interface DashboardViewProps {
  items: RentalItem[];
  bookings: Booking[];
  customers: Customer[];
  onOpenBookingModal: () => void;
  onOpenItemModal: () => void;
  onSelectBooking: (booking: Booking) => void;
  onStartInspection: (booking: Booking, type: 'pickup' | 'return') => void;
  onViewContract: (booking: Booking) => void;
  lang: 'it' | 'en';
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  items,
  bookings,
  customers,
  onOpenBookingModal,
  onOpenItemModal,
  onSelectBooking,
  onStartInspection,
  onViewContract,
  lang
}) => {
  const isIt = lang === 'it';

  // Key Calculations
  const totalFleet = items.length;
  const activeBookings = bookings.filter(b => b.status === 'active');
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed');
  const availableItems = items.filter(it => it.status === 'available');
  const maintenanceItems = items.filter(it => it.status === 'maintenance');

  const utilizationRate = totalFleet > 0 
    ? Math.round((activeBookings.length / totalFleet) * 100) 
    : 0;

  const totalMonthlyRevenue = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const pendingDeposits = bookings
    .filter(b => b.status === 'active' || b.depositStatus === 'held')
    .reduce((sum, b) => sum + b.depositAmount, 0);

  // Today's departures (bookings starting today or upcoming soon)
  // Current app date reference: late October 2026
  const departures = bookings.filter(b => b.status === 'confirmed' || (b.status === 'active' && b.startDate >= '2026-10-28'));
  const arrivals = bookings.filter(b => b.status === 'active' || b.status === 'returned');

  return (
    <div className="space-y-6">
      {/* Top Welcome & Quick Actions Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            {isIt ? 'Centro Operativo Noleggio' : 'Rental Operations Center'}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {isIt 
              ? 'Panoramica in tempo reale su flotta, uscite, rientri e verbali di ispezione.' 
              : 'Real-time overview of fleet, departures, returns, and digital inspection slips.'}
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onOpenItemModal}
            className="px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            {isIt ? 'Nuovo Mezzo' : 'Add Item'}
          </button>

          <button
            onClick={onOpenBookingModal}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            {isIt ? 'Nuova Prenotazione' : 'New Rental'}
          </button>
        </div>
      </div>

      {/* KPI 4-Metric Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1: Fleet Utilization */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{isIt ? 'Tasso Utilizzo Flotta' : 'Fleet Utilization'}</span>
            <Layers className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {utilizationRate}%
            </span>
            <span className="text-xs text-slate-500">
              ({activeBookings.length}/{totalFleet} {isIt ? 'in uso' : 'active'})
            </span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-3 overflow-hidden">
            <div 
              className="bg-amber-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${utilizationRate}%` }} 
            />
          </div>
        </div>

        {/* Metric 2: Active Rentals */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{isIt ? 'Noleggi Attivi in Corso' : 'Active Contracts'}</span>
            <Key className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {activeBookings.length}
            </span>
            <span className="text-xs text-emerald-600 font-medium">
              +{confirmedBookings.length} {isIt ? 'confermati' : 'confirmed'}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            {availableItems.length} {isIt ? 'mezzi liberi pronti a piazzale' : 'units ready on yard'}
          </p>
        </div>

        {/* Metric 3: Turnover */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{isIt ? 'Volume Noleggi (Mese)' : 'Monthly Revenue'}</span>
            <TrendingUp className="w-4 h-4 text-sky-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {formatCurrency(totalMonthlyRevenue)}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            {bookings.length} {isIt ? 'contratti registrati' : 'registered bookings'}
          </p>
        </div>

        {/* Metric 4: Deposits Held */}
        <div className="p-5 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span>{isIt ? 'Depositi Cauzionali Bloccati' : 'Deposits Held'}</span>
            <ShieldCheck className="w-4 h-4 text-amber-500" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {formatCurrency(pendingDeposits)}
            </span>
          </div>
          <p className="text-[11px] text-slate-400 mt-2 truncate">
            {isIt ? 'Garantiti con pre-autorizzazione carta' : 'Secured via pre-auth hold'}
          </p>
        </div>
      </div>

      {/* Main Two-Column Workflow Desk */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Column 1: Departures & Handover Checklist */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
            <div className="flex items-center gap-2">
              <ArrowUpRight className="w-4 h-4 text-sky-600" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {isIt ? 'Partenze & Consegne' : 'Departures & Check-outs'}
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {departures.length} {isIt ? 'in programma' : 'scheduled'}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 p-2 flex-1">
            {departures.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                {isIt ? 'Nessuna consegna prevista al momento.' : 'No departures scheduled.'}
              </div>
            ) : (
              departures.map(b => {
                const item = items.find(it => it.id === b.itemId);
                const customer = customers.find(c => c.id === b.customerId);

                return (
                  <div key={b.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg flex items-center justify-between gap-3 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-md bg-sky-50 dark:bg-sky-950/40 text-sky-600 flex items-center justify-center shrink-0">
                        <Truck className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {item?.name}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 shrink-0">
                            {item?.identifier}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {customer?.companyName || customer?.fullName} · {formatDate(b.startDate)} ({b.pickupTime})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onViewContract(b)}
                        title={isIt ? 'Vedi Contratto' : 'View Contract'}
                        className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800"
                      >
                        <FileText className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onStartInspection(b, 'pickup')}
                        className="px-2.5 py-1.5 text-xs font-medium text-white bg-sky-600 hover:bg-sky-700 rounded-md transition-colors flex items-center gap-1 shadow-xs"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {isIt ? 'Esegui Consegna' : 'Check-out'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Column 2: Returns & Inbound Inspection Checklist */}
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
            <div className="flex items-center gap-2">
              <ArrowDownLeft className="w-4 h-4 text-emerald-600" />
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                {isIt ? 'Rientri Flotta & Riconsegne' : 'Returns & Inbound Inspections'}
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500">
              {arrivals.length} {isIt ? 'noleggi attivi' : 'active rentals'}
            </span>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/80 p-2 flex-1">
            {arrivals.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">
                {isIt ? 'Nessun rientro da verificare.' : 'No returns to inspect.'}
              </div>
            ) : (
              arrivals.map(b => {
                const item = items.find(it => it.id === b.itemId);
                const customer = customers.find(c => c.id === b.customerId);

                return (
                  <div key={b.id} className="p-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 rounded-lg flex items-center justify-between gap-3 transition-colors">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-md bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                            {item?.name}
                          </span>
                          <span className="text-[10px] font-mono text-slate-500 shrink-0">
                            {item?.identifier}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {customer?.companyName || customer?.fullName} · {isIt ? 'Fine noleggio:' : 'Due:'} {formatDate(b.endDate)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => onStartInspection(b, 'return')}
                        className="px-2.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-md transition-colors flex items-center gap-1 shadow-xs"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {isIt ? 'Ispezione Rientro' : 'Check-in'}
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Fleet Maintenance Status Strip */}
      {maintenanceItems.length > 0 && (
        <div className="p-4 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-amber-100 dark:bg-amber-900/50 text-amber-700 dark:text-amber-300 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-semibold text-amber-900 dark:text-amber-200">
                {isIt ? 'Mezzi in Officina / Manutenzione Programmata' : 'Maintenance & Service Required'}
              </p>
              <p className="text-xs text-amber-700 dark:text-amber-400">
                {maintenanceItems.map(m => `${m.name} (${m.identifier})`).join(', ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
