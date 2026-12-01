import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, User, Truck, Wrench, Shield, CheckCircle } from 'lucide-react';
import { Booking, Customer, RentalItem } from '../types/rental';
import { formatCurrency, formatDate } from '../utils/formatters';

interface TimelineViewProps {
  items: RentalItem[];
  bookings: Booking[];
  customers: Customer[];
  onSelectBooking: (booking: Booking) => void;
  onNewBookingForItem?: (item: RentalItem, date: string) => void;
  lang: 'it' | 'en';
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  items,
  bookings,
  customers,
  onSelectBooking,
  onNewBookingForItem,
  lang
}) => {
  const isIt = lang === 'it';
  // Default to October/November 2026 (current active seed date)
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(9); // 0-indexed: 9 = October, 10 = November
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const monthNames = isIt 
    ? ['Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno', 'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre']
    : ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(y => y - 1);
    } else {
      setCurrentMonth(m => m - 1);
    }
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(y => y + 1);
    } else {
      setCurrentMonth(m => m + 1);
    }
  };

  const filteredItems = filterCategory === 'all' 
    ? items 
    : items.filter(it => it.industry === filterCategory);

  // Check if booking overlaps with a specific day in this month
  const getBookingsForItem = (itemId: string) => {
    return bookings.filter(b => b.itemId === itemId && b.status !== 'cancelled');
  };

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'active':
        return 'bg-emerald-600 text-white hover:bg-emerald-700';
      case 'confirmed':
        return 'bg-sky-600 text-white hover:bg-sky-700';
      case 'completed':
        return 'bg-slate-500 text-white hover:bg-slate-600';
      default:
        return 'bg-amber-600 text-white hover:bg-amber-700';
    }
  };

  return (
    <div className="space-y-4">
      {/* Timeline Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 rounded-lg">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {isIt ? 'Pianificazione visiva disponibilità e uscite' : 'Visual fleet scheduling & availability'}
            </p>
          </div>
          <div className="flex items-center gap-1 ml-4 border border-slate-200 dark:border-slate-700 rounded-lg p-0.5">
            <button
              onClick={prevMonth}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-300"
              title="Mese precedente"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={nextMonth}
              className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-slate-600 dark:text-slate-300"
              title="Mese successivo"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter industry */}
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {[
            { id: 'all', label: isIt ? 'Tutti i Mezzi' : 'All Fleet' },
            { id: 'vehicles', label: isIt ? 'Veicoli' : 'Vehicles' },
            { id: 'construction', label: isIt ? 'Edilizia' : 'Machinery' },
            { id: 'events', label: isIt ? 'Eventi/Audio' : 'Events' },
            { id: 'mobility', label: isIt ? 'E-Bike' : 'Mobility' }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilterCategory(f.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                filterCategory === f.id
                  ? 'bg-slate-900 text-white dark:bg-amber-600 dark:text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gantt Grid Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-x-auto">
        <div className="min-w-[1100px]">
          {/* Header Row: Days */}
          <div className="grid grid-cols-[260px_repeat(31,_minmax(28px,_1fr))] border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 sticky top-0 z-20">
            <div className="p-3 text-xs font-semibold text-slate-500 uppercase tracking-wider border-r border-slate-200 dark:border-slate-800">
              {isIt ? 'Mezzo / Attrezzatura' : 'Fleet Item'}
            </div>
            {daysArray.map(day => {
              const dateObj = new Date(currentYear, currentMonth, day);
              const isWeekend = dateObj.getDay() === 0 || dateObj.getDay() === 6;
              const isToday = currentYear === 2026 && currentMonth === 9 && day === 30; // 30 Oct 2026

              return (
                <div
                  key={day}
                  className={`text-center py-2 border-r border-slate-200 dark:border-slate-800 text-[11px] font-mono ${
                    isToday
                      ? 'bg-amber-500 text-white font-bold'
                      : isWeekend
                      ? 'bg-slate-100/70 dark:bg-slate-800/40 text-slate-400'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  <div>{day}</div>
                </div>
              );
            })}
          </div>

          {/* Body Rows */}
          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {filteredItems.map(item => {
              const itemBookings = getBookingsForItem(item.id);

              return (
                <div
                  key={item.id}
                  className="grid grid-cols-[260px_repeat(31,_minmax(28px,_1fr))] hover:bg-slate-50/50 dark:hover:bg-slate-800/20 group relative"
                >
                  {/* Left Column: Item info */}
                  <div className="p-2.5 border-r border-slate-200 dark:border-slate-800 flex items-center gap-2.5 bg-white dark:bg-slate-900 group-hover:bg-slate-50 dark:group-hover:bg-slate-800/30 sticky left-0 z-10">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-10 h-8 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {item.name}
                      </p>
                      <p className="text-[10px] font-mono text-slate-500 truncate">
                        {item.identifier} · {formatCurrency(item.dailyRate)}/g
                      </p>
                    </div>
                  </div>

                  {/* Day cells with rendered reservation spans */}
                  <div className="col-span-31 grid grid-cols-31 relative min-h-[48px] items-center">
                    {/* Background grid lines */}
                    {daysArray.map(day => {
                      const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                      return (
                        <div
                          key={day}
                          onClick={() => onNewBookingForItem && onNewBookingForItem(item, dateString)}
                          title={isIt ? `Clicca per prenotare per il ${day}/${currentMonth + 1}` : `Click to reserve for ${day}/${currentMonth + 1}`}
                          className="h-full border-r border-slate-100 dark:border-slate-800/60 hover:bg-amber-500/10 transition-colors cursor-pointer"
                        />
                      );
                    })}

                    {/* Booking Overlay Blocks */}
                    {itemBookings.map(bk => {
                      // Calculate start and end day in current view
                      const startDate = new Date(bk.startDate);
                      const endDate = new Date(bk.endDate);

                      const startYear = startDate.getFullYear();
                      const startMonth = startDate.getMonth();
                      const startDay = startDate.getDate();

                      const endYear = endDate.getFullYear();
                      const endMonth = endDate.getMonth();
                      const endDay = endDate.getDate();

                      // Check overlap with this month
                      const monthStart = new Date(currentYear, currentMonth, 1);
                      const monthEnd = new Date(currentYear, currentMonth, daysInMonth);

                      if (endDate < monthStart || startDate > monthEnd) {
                        return null;
                      }

                      const visibleStartDay = (startYear === currentYear && startMonth === currentMonth) ? startDay : 1;
                      const visibleEndDay = (endYear === currentYear && endMonth === currentMonth) ? endDay : daysInMonth;

                      const colSpan = Math.max(1, visibleEndDay - visibleStartDay + 1);
                      const customer = customers.find(c => c.id === bk.customerId);

                      return (
                        <div
                          key={bk.id}
                          style={{
                            gridColumnStart: visibleStartDay,
                            gridColumnEnd: `span ${colSpan}`
                          }}
                          onClick={() => onSelectBooking(bk)}
                          className={`absolute inset-y-1.5 mx-0.5 rounded-md px-2 py-1 text-[11px] font-medium shadow-xs cursor-pointer flex items-center justify-between overflow-hidden whitespace-nowrap transition-transform hover:scale-[1.01] z-10 ${getStatusColor(
                            bk.status
                          )}`}
                          title={`${bk.bookingCode} - ${customer?.fullName || 'Cliente'} (${formatDate(bk.startDate)} - ${formatDate(bk.endDate)})`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <span className="font-mono text-[10px] font-semibold opacity-90">{bk.bookingCode}</span>
                            <span className="truncate">{customer?.companyName || customer?.fullName || 'Prenotazione'}</span>
                          </div>
                          <span className="text-[10px] font-mono opacity-80 pl-1 shrink-0">
                            {formatCurrency(bk.totalAmount)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400 p-2">
        <span className="font-semibold text-slate-700 dark:text-slate-300">{isIt ? 'Legenda Stati:' : 'Status Legend:'}</span>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-emerald-600" />
          <span>{isIt ? 'Noleggio Attivo / In Corso' : 'Active On Rent'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-sky-600" />
          <span>{isIt ? 'Confermato / Futuro' : 'Confirmed'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-amber-600" />
          <span>{isIt ? 'Bozza / Riservato' : 'Draft / Reserved'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded bg-slate-500" />
          <span>{isIt ? 'Completato / Rientrato' : 'Completed'}</span>
        </div>
      </div>
    </div>
  );
};
