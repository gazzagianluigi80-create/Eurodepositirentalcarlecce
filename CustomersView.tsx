import React, { useState } from 'react';
import { 
  Search, Plus, User, Building, Phone, Mail, 
  MapPin, CreditCard, CalendarPlus, Edit2, Trash2, Award, Star 
} from 'lucide-react';
import { Customer } from '../types/rental';
import { formatDate } from '../utils/formatters';

interface CustomersViewProps {
  customers: Customer[];
  onOpenCustomerModal: (customer?: Customer) => void;
  onDeleteCustomer: (id: string) => void;
  onNewBookingForCustomer: (customer: Customer) => void;
  lang: 'it' | 'en';
}

export const CustomersView: React.FC<CustomersViewProps> = ({
  customers,
  onOpenCustomerModal,
  onDeleteCustomer,
  onNewBookingForCustomer,
  lang
}) => {
  const isIt = lang === 'it';
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const filteredCustomers = customers.filter(c => {
    const matchesSearch =
      c.fullName.toLowerCase().includes(search.toLowerCase()) ||
      (c.companyName?.toLowerCase().includes(search.toLowerCase()) ?? false) ||
      c.vatOrTaxId.toLowerCase().includes(search.toLowerCase()) ||
      c.city.toLowerCase().includes(search.toLowerCase()) ||
      c.idOrLicenseNumber.toLowerCase().includes(search.toLowerCase());

    const matchesType = filterType === 'all' || c.type === filterType;

    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={isIt ? 'Cerca cliente, P.IVA, patente...' : 'Search customer, VAT, license...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {[
              { id: 'all', label: isIt ? 'Tutti i Clienti' : 'All Customers' },
              { id: 'business', label: isIt ? 'Aziende' : 'Corporate' },
              { id: 'individual', label: isIt ? 'Privati' : 'Individuals' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setFilterType(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                  filterType === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => onOpenCustomerModal()}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shadow-xs"
          >
            <Plus className="w-4 h-4" />
            {isIt ? 'Nuovo Cliente' : 'Add Customer'}
          </button>
        </div>
      </div>

      {/* Customers Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredCustomers.map(customer => (
          <div
            key={customer.id}
            className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-5 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col justify-between space-y-4"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 shrink-0 font-bold text-xs">
                    {customer.type === 'business' ? <Building className="w-5 h-5 text-amber-600" /> : <User className="w-5 h-5 text-sky-600" />}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {customer.companyName || customer.fullName}
                    </h3>
                    {customer.companyName && (
                      <p className="text-xs text-slate-500">Ref: {customer.fullName}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center text-amber-500 text-xs">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="ml-1 font-semibold">{customer.rating}</span>
                </div>
              </div>

              {/* Unboxed details with separators */}
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-4 space-y-1.5">
                <p className="flex items-center gap-2">
                  <span className="font-mono text-slate-700 dark:text-slate-300">{customer.vatOrTaxId}</span>
                  <span aria-hidden="true">·</span>
                  <span>{customer.type === 'business' ? (isIt ? 'Azienda' : 'Business') : (isIt ? 'Privato' : 'Individual')}</span>
                </p>

                <p className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>{customer.phone}</span>
                </p>

                <p className="flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{customer.email}</span>
                </p>

                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{customer.address}, {customer.city}</span>
                </p>
              </div>

              {/* License Status Strip */}
              <div className="mt-4 p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 text-[11px] flex items-center justify-between">
                <div>
                  <span className="text-slate-400 block">{isIt ? 'Patente / Documento' : 'License / Doc'}</span>
                  <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                    {customer.idOrLicenseNumber}
                  </span>
                </div>
                <div className="text-right">
                  <span className="text-slate-400 block">{isIt ? 'Scadenza' : 'Expiry'}</span>
                  <span className="font-mono text-slate-600 dark:text-slate-400">
                    {formatDate(customer.licenseExpiry)}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-mono">
                {customer.totalRentals} {isIt ? 'noleggi eseguiti' : 'rentals'}
              </span>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => onNewBookingForCustomer(customer)}
                  title={isIt ? 'Nuovo noleggio per questo cliente' : 'Book for this customer'}
                  className="px-2.5 py-1 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-md transition-colors flex items-center gap-1 shadow-xs"
                >
                  <CalendarPlus className="w-3.5 h-3.5" />
                  {isIt ? 'Noleggia' : 'Rent'}
                </button>
                <button
                  onClick={() => onOpenCustomerModal(customer)}
                  className="p-1.5 text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => {
                    if (confirm(isIt ? 'Eliminare questo cliente?' : 'Delete customer?')) {
                      onDeleteCustomer(customer.id);
                    }
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50 dark:hover:bg-rose-950/30"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
