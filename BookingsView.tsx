import React, { useState } from 'react';
import { 
  Search, Plus, Download, FileText, CheckCircle2, 
  ArrowUpRight, ArrowDownLeft, Edit2, Trash2, Key, ShieldCheck 
} from 'lucide-react';
import { Booking, Customer, RentalItem, BookingStatus } from '../types/rental';
import { formatCurrency, formatDate, exportToCSV } from '../utils/formatters';

interface BookingsViewProps {
  bookings: Booking[];
  items: RentalItem[];
  customers: Customer[];
  onOpenBookingModal: (booking?: Booking) => void;
  onDeleteBooking: (id: string) => void;
  onStartInspection: (booking: Booking, type: 'pickup' | 'return') => void;
  onViewContract: (booking: Booking) => void;
  lang: 'it' | 'en';
}

export const BookingsView: React.FC<BookingsViewProps> = ({
  bookings,
  items,
  customers,
  onOpenBookingModal,
  onDeleteBooking,
  onStartInspection,
  onViewContract,
  lang
}) => {
  const isIt = lang === 'it';
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredBookings = bookings.filter(b => {
    const customer = customers.find(c => c.id === b.customerId);
    const item = items.find(it => it.id === b.itemId);

    const matchesSearch =
      b.bookingCode.toLowerCase().includes(search.toLowerCase()) ||
      (customer?.fullName.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (customer?.companyName?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (item?.name.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      (item?.identifier.toLowerCase().includes(search.toLowerCase()) ?? false);

    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const handleExportCSV = () => {
    const rows = bookings.map(b => {
      const customer = customers.find(c => c.id === b.customerId);
      const item = items.find(it => it.id === b.itemId);
      return {
        'Codice Prenotazione': b.bookingCode,
        'Cliente': customer?.companyName || customer?.fullName || '',
        'P.IVA / CF': customer?.vatOrTaxId || '',
        'Mezzo': item?.name || '',
        'Targa / Matricola': item?.identifier || '',
        'Data Inizio': b.startDate,
        'Data Fine': b.endDate,
        'Giorni': b.totalDays,
        'Tariffa Giorno (€)': b.dailyRate,
        'Totale Noleggio (€)': b.totalAmount,
        'Cauzione (€)': b.depositAmount,
        'Stato': b.status,
        'Stato Pagamento': b.paymentStatus
      };
    });
    exportToCSV(`prenotazioni_noleggio_${new Date().toISOString().split('T')[0]}.csv`, rows);
  };

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'active':
        return <span className="text-emerald-600 dark:text-emerald-400 font-semibold">{isIt ? 'In Corso' : 'Active'}</span>;
      case 'confirmed':
        return <span className="text-sky-600 dark:text-sky-400 font-semibold">{isIt ? 'Confermata' : 'Confirmed'}</span>;
      case 'returned':
        return <span className="text-purple-600 dark:text-purple-400 font-semibold">{isIt ? 'Rientrato' : 'Returned'}</span>;
      case 'completed':
        return <span className="text-slate-500 dark:text-slate-400">{isIt ? 'Completata' : 'Completed'}</span>;
      case 'draft':
        return <span className="text-amber-600 dark:text-amber-400">{isIt ? 'Bozza' : 'Draft'}</span>;
      case 'cancelled':
        return <span className="text-rose-500 line-through">{isIt ? 'Annullata' : 'Cancelled'}</span>;
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={isIt ? 'Cerca codice, cliente o targa...' : 'Search code, customer or plate...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {/* Status Tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
            {[
              { id: 'all', label: isIt ? 'Tutte' : 'All' },
              { id: 'confirmed', label: isIt ? 'Confermate' : 'Confirmed' },
              { id: 'active', label: isIt ? 'In Corso' : 'Active' },
              { id: 'completed', label: isIt ? 'Completate' : 'Done' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  statusFilter === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            {isIt ? 'Esporta CSV' : 'Export CSV'}
          </button>

          <button
            onClick={() => onOpenBookingModal()}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            {isIt ? 'Nuova Prenotazione' : 'New Booking'}
          </button>
        </div>
      </div>

      {/* Bookings Table */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-3.5 font-semibold">{isIt ? 'Codice' : 'Code'}</th>
                <th className="p-3.5 font-semibold">{isIt ? 'Cliente Intestatario' : 'Customer'}</th>
                <th className="p-3.5 font-semibold">{isIt ? 'Mezzo Noleggiato' : 'Rental Item'}</th>
                <th className="p-3.5 font-semibold">{isIt ? 'Periodo' : 'Period'}</th>
                <th className="p-3.5 font-semibold">{isIt ? 'Stato' : 'Status'}</th>
                <th className="p-3.5 font-semibold text-right">{isIt ? 'Totale' : 'Total'}</th>
                <th className="p-3.5 font-semibold text-right">{isIt ? 'Cauzione' : 'Deposit'}</th>
                <th className="p-3.5 font-semibold text-right">{isIt ? 'Azioni' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-slate-400">
                    {isIt ? 'Nessuna prenotazione trovata per i criteri selezionati.' : 'No reservations found.'}
                  </td>
                </tr>
              ) : (
                filteredBookings.map(b => {
                  const customer = customers.find(c => c.id === b.customerId);
                  const item = items.find(it => it.id === b.itemId);

                  return (
                    <tr key={b.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                      <td className="p-3.5 font-mono font-semibold text-slate-900 dark:text-white">
                        {b.bookingCode}
                      </td>
                      <td className="p-3.5">
                        <span className="font-semibold text-slate-900 dark:text-white block">
                          {customer?.companyName || customer?.fullName}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {customer?.city} · {customer?.phone}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          {item && (
                            <img
                              src={item.image}
                              alt={item.name}
                              referrerPolicy="no-referrer"
                              className="w-8 h-6 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                            />
                          )}
                          <div>
                            <span className="font-medium text-slate-800 dark:text-slate-200 block truncate max-w-[180px]">
                              {item?.name}
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              {item?.identifier}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className="text-slate-700 dark:text-slate-300 block">
                          {formatDate(b.startDate)} → {formatDate(b.endDate)}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {b.totalDays} {isIt ? 'giorni' : 'days'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        {getStatusBadge(b.status)}
                      </td>
                      <td className="p-3.5 text-right font-mono font-semibold text-slate-900 dark:text-white">
                        {formatCurrency(b.totalAmount)}
                      </td>
                      <td className="p-3.5 text-right font-mono text-slate-500">
                        {formatCurrency(b.depositAmount)}
                      </td>
                      <td className="p-3.5 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {/* Workflow status advance buttons */}
                          {b.status === 'confirmed' && (
                            <button
                              onClick={() => onStartInspection(b, 'pickup')}
                              title={isIt ? 'Esegui Consegna (Check-out)' : 'Check-out Handover'}
                              className="px-2 py-1 text-[11px] font-medium text-white bg-sky-600 hover:bg-sky-700 rounded transition-colors flex items-center gap-1"
                            >
                              <ArrowUpRight className="w-3 h-3" />
                              {isIt ? 'Consegna' : 'Check-out'}
                            </button>
                          )}

                          {b.status === 'active' && (
                            <button
                              onClick={() => onStartInspection(b, 'return')}
                              title={isIt ? 'Esegui Rientro (Check-in)' : 'Check-in Return'}
                              className="px-2 py-1 text-[11px] font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded transition-colors flex items-center gap-1"
                            >
                              <ArrowDownLeft className="w-3 h-3" />
                              {isIt ? 'Rientro' : 'Check-in'}
                            </button>
                          )}

                          <button
                            onClick={() => onViewContract(b)}
                            title={isIt ? 'Visualizza Contratto' : 'View Contract'}
                            className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <FileText className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => onOpenBookingModal(b)}
                            title={isIt ? 'Modifica Prenotazione' : 'Edit Booking'}
                            className="p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>

                          <button
                            onClick={() => {
                              if (confirm(isIt ? 'Cancellare questa prenotazione?' : 'Cancel this booking?')) {
                                onDeleteBooking(b.id);
                              }
                            }}
                            title={isIt ? 'Cancella' : 'Delete'}
                            className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 dark:hover:bg-rose-950/30"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
