import React, { useState, useEffect } from 'react';
import { X, Check, User, Building, CreditCard } from 'lucide-react';
import { Customer } from '../types/rental';

interface CustomerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (customer: Customer) => void;
  editingCustomer?: Customer | null;
  lang: 'it' | 'en';
}

export const CustomerModal: React.FC<CustomerModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingCustomer,
  lang
}) => {
  const isIt = lang === 'it';

  const [type, setType] = useState<'individual' | 'business'>('business');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [vatOrTaxId, setVatOrTaxId] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [idOrLicenseNumber, setIdOrLicenseNumber] = useState('');
  const [licenseExpiry, setLicenseExpiry] = useState('2030-01-01');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingCustomer) {
      setType(editingCustomer.type);
      setFullName(editingCustomer.fullName);
      setCompanyName(editingCustomer.companyName || '');
      setVatOrTaxId(editingCustomer.vatOrTaxId);
      setEmail(editingCustomer.email);
      setPhone(editingCustomer.phone);
      setAddress(editingCustomer.address);
      setCity(editingCustomer.city);
      setIdOrLicenseNumber(editingCustomer.idOrLicenseNumber);
      setLicenseExpiry(editingCustomer.licenseExpiry);
      setNotes(editingCustomer.notes || '');
    } else {
      setType('business');
      setFullName('');
      setCompanyName('');
      setVatOrTaxId('');
      setEmail('');
      setPhone('');
      setAddress('');
      setCity('');
      setIdOrLicenseNumber('');
      setLicenseExpiry('2030-01-01');
      setNotes('');
    }
  }, [editingCustomer, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customer: Customer = {
      id: editingCustomer?.id || `cust-${Date.now()}`,
      type,
      fullName: fullName.trim(),
      companyName: type === 'business' ? companyName.trim() : undefined,
      vatOrTaxId: vatOrTaxId.trim().toUpperCase(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      idOrLicenseNumber: idOrLicenseNumber.trim().toUpperCase(),
      licenseExpiry,
      totalRentals: editingCustomer?.totalRentals || 0,
      rating: editingCustomer?.rating || 5,
      notes,
      createdAt: editingCustomer?.createdAt || new Date().toISOString().split('T')[0]
    };

    onSave(customer);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {editingCustomer ? (isIt ? 'Modifica Anagrafica Cliente' : 'Edit Customer Profile') : (isIt ? 'Nuovo Cliente / Conduttore' : 'New Customer Profile')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="flex items-center gap-3 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setType('business')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
                type === 'business'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <Building className="w-4 h-4" />
              {isIt ? 'Azienda / Ditta Individuale' : 'Business / Corporate'}
            </button>
            <button
              type="button"
              onClick={() => setType('individual')}
              className={`flex-1 py-1.5 text-xs font-medium rounded-md transition-colors flex items-center justify-center gap-1.5 ${
                type === 'individual'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              <User className="w-4 h-4" />
              {isIt ? 'Privato / Persona Fisica' : 'Individual'}
            </button>
          </div>

          {type === 'business' && (
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Ragione Sociale Azienda' : 'Company Name'} *
              </label>
              <input
                type="text"
                required
                value={companyName}
                onChange={e => setCompanyName(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {type === 'business' ? (isIt ? 'Nome Referente / Autista' : 'Driver / Contact Name') : (isIt ? 'Nome e Cognome' : 'Full Name')} *
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={e => setFullName(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Partita IVA o Codice Fiscale' : 'Tax ID / VAT'} *
              </label>
              <input
                type="text"
                required
                value={vatOrTaxId}
                onChange={e => setVatOrTaxId(e.target.value)}
                className="w-full px-3 py-1.5 text-sm font-mono uppercase bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                Email *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Telefono / Cellulare' : 'Phone'} *
              </label>
              <input
                type="text"
                required
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="md:col-span-2">
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Indirizzo Completo' : 'Address'}
              </label>
              <input
                type="text"
                value={address}
                onChange={e => setAddress(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Città e Prov.' : 'City'}
              </label>
              <input
                type="text"
                value={city}
                onChange={e => setCity(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Numero Patente / Documento' : 'Driver License / ID'} *
              </label>
              <input
                type="text"
                required
                value={idOrLicenseNumber}
                onChange={e => setIdOrLicenseNumber(e.target.value)}
                className="w-full px-3 py-1.5 text-xs font-mono uppercase bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Scadenza Patente' : 'License Expiry Date'}
              </label>
              <input
                type="date"
                value={licenseExpiry}
                onChange={e => setLicenseExpiry(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
            >
              {isIt ? 'Annulla' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg flex items-center gap-1.5 shadow-sm"
            >
              <Check className="w-4 h-4" />
              {isIt ? 'Salva Cliente' : 'Save Customer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
