import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, ShieldCheck, DollarSign, User, AlertCircle, Check } from 'lucide-react';
import { Booking, Customer, RentalItem, InsuranceType } from '../types/rental';
import { formatCurrency, calculateDaysBetween } from '../utils/formatters';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (booking: Booking) => void;
  items: RentalItem[];
  customers: Customer[];
  editingBooking?: Booking | null;
  preselectedItem?: RentalItem | null;
  preselectedDate?: string | null;
  lang: 'it' | 'en';
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  onSave,
  items,
  customers,
  editingBooking,
  preselectedItem,
  preselectedDate,
  lang
}) => {
  const isIt = lang === 'it';

  const [customerId, setCustomerId] = useState(customers[0]?.id || '');
  const [itemId, setItemId] = useState(preselectedItem?.id || items[0]?.id || '');
  const [startDate, setStartDate] = useState(preselectedDate || '2026-11-01');
  const [endDate, setEndDate] = useState('2026-11-04');
  const [pickupTime, setPickupTime] = useState('09:00');
  const [returnTime, setReturnTime] = useState('18:00');
  const [insuranceType, setInsuranceType] = useState<InsuranceType>('full_kasko');
  const [paymentStatus, setPaymentStatus] = useState<Booking['paymentStatus']>('paid');
  const [status, setStatus] = useState<Booking['status']>('confirmed');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingBooking) {
      setCustomerId(editingBooking.customerId);
      setItemId(editingBooking.itemId);
      setStartDate(editingBooking.startDate);
      setEndDate(editingBooking.endDate);
      setPickupTime(editingBooking.pickupTime);
      setReturnTime(editingBooking.returnTime);
      setInsuranceType(editingBooking.insuranceType);
      setPaymentStatus(editingBooking.paymentStatus);
      setStatus(editingBooking.status);
      setNotes(editingBooking.notes || '');
    } else if (isOpen) {
      if (preselectedItem) setItemId(preselectedItem.id);
      if (preselectedDate) {
        setStartDate(preselectedDate);
        // Default 3 days rental
        const d = new Date(preselectedDate);
        d.setDate(d.getDate() + 3);
        setEndDate(d.toISOString().split('T')[0]);
      }
    }
  }, [editingBooking, preselectedItem, preselectedDate, isOpen]);

  if (!isOpen) return null;

  const selectedItem = items.find(it => it.id === itemId);
  const selectedCustomer = customers.find(c => c.id === customerId);

  const totalDays = calculateDaysBetween(startDate, endDate);
  const dailyRate = selectedItem?.dailyRate || 85;
  const baseAmount = totalDays * dailyRate;

  const insuranceDailyRate = insuranceType === 'basic' ? 0 : insuranceType === 'medium' ? 15 : 25;
  const insuranceAmount = totalDays * insuranceDailyRate;
  const totalAmount = baseAmount + insuranceAmount;
  const depositAmount = selectedItem?.securityDeposit || 500;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const booking: Booking = {
      id: editingBooking?.id || `bk-${Date.now()}`,
      bookingCode: editingBooking?.bookingCode || `RN-2026-${Math.floor(100 + Math.random() * 900)}`,
      customerId,
      itemId,
      startDate,
      endDate,
      pickupTime,
      returnTime,
      status,
      totalDays,
      dailyRate,
      baseAmount,
      insuranceType,
      insuranceAmount,
      totalAmount,
      depositAmount,
      depositStatus: 'held',
      paymentStatus,
      notes,
      createdAt: editingBooking?.createdAt || new Date().toISOString().split('T')[0]
    };

    onSave(booking);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {editingBooking 
                ? (isIt ? 'Modifica Prenotazione' : 'Edit Reservation') 
                : (isIt ? 'Nuova Prenotazione / Contratto di Noleggio' : 'New Rental Reservation')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Customer & Item Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Cliente Intestatario' : 'Customer / Company'} *
              </label>
              <select
                required
                value={customerId}
                onChange={e => setCustomerId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              >
                {customers.map(c => (
                  <option key={c.id} value={c.id}>
                    {c.companyName ? `${c.companyName} (${c.fullName})` : c.fullName} · {c.city}
                  </option>
                ))}
              </select>
              {selectedCustomer && (
                <p className="text-[11px] text-slate-500 mt-1">
                  {isIt ? 'Patente/Doc:' : 'Doc:'} {selectedCustomer.idOrLicenseNumber} · Tel: {selectedCustomer.phone}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Mezzo / Attrezzatura da Noleggiare' : 'Rental Fleet Item'} *
              </label>
              <select
                required
                value={itemId}
                onChange={e => setItemId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              >
                {items.map(it => (
                  <option key={it.id} value={it.id}>
                    {it.name} ({it.identifier}) - {formatCurrency(it.dailyRate)}/g
                  </option>
                ))}
              </select>
              {selectedItem && (
                <p className="text-[11px] text-slate-500 mt-1">
                  {isIt ? 'Sede:' : 'Location:'} {selectedItem.location} · {isIt ? 'Cauzione:' : 'Deposit:'} {formatCurrency(selectedItem.securityDeposit)}
                </p>
              )}
            </div>
          </div>

          {/* Dates & Times */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Data Ritiro' : 'Start Date'}
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Ora Ritiro' : 'Pickup Time'}
              </label>
              <input
                type="time"
                value={pickupTime}
                onChange={e => setPickupTime(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Data Rientro' : 'End Date'}
              </label>
              <input
                type="date"
                required
                min={startDate}
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Ora Riconsegna' : 'Return Time'}
              </label>
              <input
                type="time"
                value={returnTime}
                onChange={e => setReturnTime(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>
          </div>

          {/* Insurance Package & Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Pacchetto Copertura Assicurativa' : 'Insurance Coverage'}
              </label>
              <div className="space-y-1.5">
                {[
                  { id: 'basic', label: isIt ? 'Base (RCA / Franchigia standard €1.500)' : 'Basic (Franchise €1.500)', extra: '+€0/g' },
                  { id: 'medium', label: isIt ? 'Medium (Franchigia ridotta a €500 + Cristalli)' : 'Medium (Franchise €500)', extra: '+€15/g' },
                  { id: 'full_kasko', label: isIt ? 'Full Kasko (Zero Franchigia + Assistenza H24)' : 'Full Kasko (Zero Franchise + H24)', extra: '+€25/g' }
                ].map(ins => (
                  <label
                    key={ins.id}
                    className={`flex items-center justify-between p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                      insuranceType === ins.id
                        ? 'border-amber-500 bg-amber-500/10 text-amber-900 dark:text-amber-200'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="insurance"
                        checked={insuranceType === ins.id}
                        onChange={() => setInsuranceType(ins.id as any)}
                        className="text-amber-600 focus:ring-amber-500"
                      />
                      <span>{ins.label}</span>
                    </div>
                    <span className="font-mono font-semibold">{ins.extra}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {isIt ? 'Stato Prenotazione' : 'Booking Status'}
                </label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
                >
                  <option value="confirmed">{isIt ? 'Confermata (In attesa di ritiro)' : 'Confirmed (Awaiting pickup)'}</option>
                  <option value="active">{isIt ? 'Attiva (Mezzo già consegnato)' : 'Active (Handed over)'}</option>
                  <option value="draft">{isIt ? 'Bozza / Preventivo' : 'Draft / Quote'}</option>
                  <option value="returned">{isIt ? 'Rientrato (Da verificare)' : 'Returned'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {isIt ? 'Stato Pagamento Noleggio' : 'Payment Status'}
                </label>
                <select
                  value={paymentStatus}
                  onChange={e => setPaymentStatus(e.target.value as any)}
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
                >
                  <option value="paid">{isIt ? 'Saldato (Ricevuta emessa)' : 'Paid'}</option>
                  <option value="pending">{isIt ? 'In Attesa di Pagamento' : 'Pending'}</option>
                  <option value="partial">{isIt ? 'Acconto Ricevuto' : 'Partial Deposit'}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                  {isIt ? 'Note & Reperibilità' : 'Internal Notes'}
                </label>
                <input
                  type="text"
                  placeholder={isIt ? 'es. Richiesto carrello o secondo autista' : 'e.g. Additional driver...'}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
                />
              </div>
            </div>
          </div>

          {/* Pricing Calculation Summary Box */}
          <div className="p-4 bg-slate-900 text-white rounded-xl flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-400">
                {totalDays} {isIt ? 'giorni di noleggio' : 'rental days'} · {formatCurrency(dailyRate)}/g
              </p>
              <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
                <span>{isIt ? 'Base:' : 'Base:'} {formatCurrency(baseAmount)}</span>
                <span>+</span>
                <span>{isIt ? 'Assicurazione:' : 'Insurance:'} {formatCurrency(insuranceAmount)}</span>
                <span>·</span>
                <span className="text-amber-400 font-mono">
                  {isIt ? 'Cauzione Bloccata:' : 'Deposit:'} {formatCurrency(depositAmount)}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-400 uppercase tracking-wider block">
                {isIt ? 'Totale Noleggio' : 'Total Price'}
              </span>
              <span className="text-2xl font-bold font-mono text-amber-400">
                {formatCurrency(totalAmount)}
              </span>
            </div>
          </div>

          {/* Modal Actions */}
          <div className="flex items-center justify-end gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              {isIt ? 'Annulla' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium text-white bg-amber-600 hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Check className="w-4 h-4" />
              {isIt ? 'Salva e Conferma Noleggio' : 'Save & Confirm Rental'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
