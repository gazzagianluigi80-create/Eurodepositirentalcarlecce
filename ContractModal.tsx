import React from 'react';
import { X, Printer, ShieldCheck, FileText, CheckCircle2 } from 'lucide-react';
import { Booking, Customer, RentalItem } from '../types/rental';
import { formatCurrency, formatDate } from '../utils/formatters';

interface ContractModalProps {
  booking: Booking;
  customer?: Customer;
  item?: RentalItem;
  isOpen: boolean;
  onClose: () => void;
  lang: 'it' | 'en';
}

export const ContractModal: React.FC<ContractModalProps> = ({
  booking,
  customer,
  item,
  isOpen,
  onClose,
  lang
}) => {
  const isIt = lang === 'it';
  if (!isOpen || !customer || !item) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-4xl my-8 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header - Hidden on Print */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 no-print">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {isIt ? 'Contratto di Locazione / Noleggio' : 'Rental Agreement & Contract'} · <span className="font-mono">{booking.bookingCode}</span>
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
            >
              <Printer className="w-4 h-4" />
              {isIt ? 'Stampa / Salva PDF' : 'Print / Save PDF'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Contract Document */}
        <div className="p-8 overflow-y-auto space-y-6 text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 print:text-black print:p-0">
          {/* Document Header */}
          <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-6 print:border-black">
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white print:text-black">
                NoleggioPro Fleet & Equipment S.r.l.
              </span>
              <p className="text-xs text-slate-500 print:text-slate-700 mt-1">
                Via dell Industria 12 · 20100 Milano (MI) · P.IVA: IT09876543210<br />
                Tel: +39 02 8000 1234 · PEC: noleggiopro@pec.it · www.noleggiopro.it
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-semibold print:border print:border-black">
                CONTRATTO N. {booking.bookingCode}
              </span>
              <p className="text-xs text-slate-500 dark:text-slate-400 print:text-black mt-1 font-mono">
                {isIt ? 'Data emissione:' : 'Issue Date:'} {formatDate(booking.createdAt)}
              </p>
            </div>
          </div>

          {/* Section 1: Parties */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 print:bg-transparent print:border-black">
            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 print:text-black">
                {isIt ? 'LOCATORE (Azienda Noleggiante)' : 'LESSOR (Rental Company)'}
              </h4>
              <p className="text-xs font-semibold text-slate-900 dark:text-white print:text-black">NoleggioPro Fleet & Equipment S.r.l.</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 print:text-black">Sede Operativa: {item.location}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400 print:text-black">Responsabile Consegna: Gianluigi Gazza</p>
            </div>

            <div>
              <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 print:text-black">
                {isIt ? 'CONDUTTORE (Cliente / Utilizzatore)' : 'LESSEE (Client / Driver)'}
              </h4>
              <p className="text-xs font-semibold text-slate-900 dark:text-white print:text-black">
                {customer.companyName ? `${customer.companyName} (${customer.fullName})` : customer.fullName}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 print:text-black">
                {isIt ? 'P.IVA / Cod. Fiscale:' : 'Tax ID:'} <span className="font-mono">{customer.vatOrTaxId}</span>
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 print:text-black">
                {customer.address}, {customer.city}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 print:text-black">
                {isIt ? 'Doc. / Patente:' : 'License No:'} <span className="font-mono">{customer.idOrLicenseNumber}</span> ({isIt ? 'Scadenza:' : 'Exp:'} {formatDate(customer.licenseExpiry)})
              </p>
            </div>
          </div>

          {/* Section 2: Object of Rental */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 print:text-black">
              {isIt ? 'OGGETTO DELLA LOCAZIONE' : 'RENTAL ITEM DETAILS'}
            </h4>
            <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden print:border-black">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 print:bg-gray-100 print:text-black">
                  <tr>
                    <th className="p-2.5 font-semibold">{isIt ? 'Descrizione Mezzo / Attrezzatura' : 'Item Description'}</th>
                    <th className="p-2.5 font-semibold">{isIt ? 'Targa / Matricola' : 'Serial / Plate'}</th>
                    <th className="p-2.5 font-semibold">{isIt ? 'Periodo Noleggio' : 'Rental Period'}</th>
                    <th className="p-2.5 font-semibold text-right">{isIt ? 'Giorni' : 'Days'}</th>
                    <th className="p-2.5 font-semibold text-right">{isIt ? 'Tariffa/Giorno' : 'Daily Rate'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 print:divide-black">
                  <tr>
                    <td className="p-2.5 font-medium">{item.name}</td>
                    <td className="p-2.5 font-mono">{item.identifier}</td>
                    <td className="p-2.5">
                      {formatDate(booking.startDate)} ({booking.pickupTime}) → {formatDate(booking.endDate)} ({booking.returnTime})
                    </td>
                    <td className="p-2.5 text-right font-mono">{booking.totalDays}</td>
                    <td className="p-2.5 text-right font-mono">{formatCurrency(booking.dailyRate)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3: Financial Summary */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <div className="text-xs text-slate-500 space-y-1.5 print:text-black">
              <p className="font-semibold text-slate-700 dark:text-slate-300 print:text-black">
                {isIt ? 'Condizioni Economiche & Deposito' : 'Financial Terms & Security Deposit'}:
              </p>
              <p>· {isIt ? 'Deposito Cauzionale:' : 'Deposit:'} <strong className="font-mono text-slate-900 dark:text-white print:text-black">{formatCurrency(booking.depositAmount)}</strong> ({booking.depositStatus === 'held' ? (isIt ? 'Trattenuto su carta/bonifico' : 'Held') : (isIt ? 'Rilasciato' : 'Released')})</p>
              <p>· {isIt ? 'Piano Assicurativo:' : 'Insurance Plan:'} <strong className="capitalize text-slate-900 dark:text-white print:text-black">{booking.insuranceType.replace('_', ' ')}</strong></p>
              <p>· {isIt ? 'Stato Pagamento Noleggio:' : 'Payment Status:'} <strong className="uppercase text-slate-900 dark:text-white print:text-black">{booking.paymentStatus}</strong></p>
            </div>

            <div className="border border-slate-200 dark:border-slate-800 rounded-lg p-3 space-y-1.5 text-xs bg-slate-50 dark:bg-slate-800/20 print:bg-transparent print:border-black">
              <div className="flex justify-between">
                <span>{isIt ? 'Canone Noleggio Base' : 'Base Rental Fee'}:</span>
                <span className="font-mono">{formatCurrency(booking.baseAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>{isIt ? 'Integrazione Assicurativa' : 'Insurance Package'}:</span>
                <span className="font-mono">{formatCurrency(booking.insuranceAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>{isIt ? 'IVA (22%)' : 'VAT / Tax (22%)'}:</span>
                <span className="font-mono">{formatCurrency((booking.baseAmount + booking.insuranceAmount) * 0.22)}</span>
              </div>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-1.5 flex justify-between font-bold text-sm text-slate-900 dark:text-white print:text-black">
                <span>{isIt ? 'TOTALE CONTRATTO' : 'TOTAL AMOUNT'}:</span>
                <span className="font-mono">{formatCurrency(booking.totalAmount * 1.22)}</span>
              </div>
            </div>
          </div>

          {/* Section 4: Legal Terms & Conditions Clauses */}
          <div className="text-[10px] leading-relaxed text-slate-500 dark:text-slate-400 print:text-slate-700 border-t border-slate-200 dark:border-slate-800 pt-4 space-y-1.5 print:border-black">
            <p className="font-semibold text-slate-700 dark:text-slate-300 print:text-black">
              {isIt ? 'CLAUSOLE GENERALI DI LOCAZIONE (Sintesi Artt. 1571 e ss. Codice Civile):' : 'STANDARD LEASE & RENTAL TERMS:'}
            </p>
            <p>
              1. <strong>Stato del bene</strong>: Il Conduttore dichiara di aver ispezionato il bene e di riceverlo in perfetto stato di funzionamento, pulizia e manutenzione come da verbale di consegna allegato.
            </p>
            <p>
              2. <strong>Uso e custodia</strong>: Il mezzo deve essere condotto o manovrato esclusivamente dal soggetto autorizzato indicato in contratto munito di patente o abilitazione in corso di validità. È vietata la sublocazione o l uso in violazione del Codice della Strada o norme sulla sicurezza cantieri (D.Lgs. 81/08).
            </p>
            <p>
              3. <strong>Carburante e Riconsegna</strong>: Il mezzo viene consegnato con il livello di carburante/ricarica indicato nel verbale e deve essere restituito con lo stesso livello. In difetto verrà addebitato il costo del reintegro più penale di servizio di € 25,00.
            </p>
            <p>
              4. <strong>Franchigia & Deposito</strong>: In caso di danni o furto, il locatore tratterrà a titolo di risarcimento cauzione e franchigia fino al massimale concordato.
            </p>
          </div>

          {/* Section 5: Signatures Box */}
          <div className="grid grid-cols-2 gap-8 pt-6 border-t border-slate-200 dark:border-slate-800 print:border-black">
            <div className="border border-dashed border-slate-300 dark:border-slate-700 p-4 rounded-lg text-center h-32 flex flex-col justify-between print:border-black">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 print:text-black">
                {isIt ? 'Firma per NoleggioPro (Il Locatore)' : 'Signature for Lessor'}
              </span>
              <div className="font-serif italic text-sm text-slate-800 dark:text-slate-200 print:text-black">
                Gianluigi Gazza
              </div>
              <span className="text-[10px] text-slate-400 print:text-slate-600">Documento firmato digitalmente</span>
            </div>

            <div className="border border-dashed border-slate-300 dark:border-slate-700 p-4 rounded-lg text-center h-32 flex flex-col justify-between print:border-black">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-400 print:text-black">
                {isIt ? 'Firma per Accettazione (Il Conduttore)' : 'Signature of Lessee'}
              </span>
              <div className="flex items-center justify-center h-12">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span className="text-xs text-slate-500 ml-1.5 font-medium">{customer.fullName}</span>
              </div>
              <span className="text-[10px] text-slate-400 print:text-slate-600">Accetta specificamente gli artt. 1, 2, 3, 4</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
