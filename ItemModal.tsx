import React, { useState, useEffect } from 'react';
import { X, Check, Truck, Image, Wrench } from 'lucide-react';
import { RentalItem, RentalCategory, IndustryType, ItemStatus } from '../types/rental';

interface ItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (item: RentalItem) => void;
  editingItem?: RentalItem | null;
  lang: 'it' | 'en';
}

const PRESET_IMAGES = [
  { label: 'Furgone Cargo Pro', url: '/src/assets/images/rental_vehicle_van_1793406173750.jpg' },
  { label: 'Mini Escavatore CAT', url: '/src/assets/images/rental_equipment_excavator_1793406175295.jpg' },
  { label: 'Mixer Audio & Luci Live', url: '/src/assets/images/rental_audiovisual_gear_1793406175687.jpg' },
  { label: 'E-Bike Urbana Premium', url: '/src/assets/images/rental_ebike_mobility_1793406174850.jpg' },
];

export const ItemModal: React.FC<ItemModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingItem,
  lang
}) => {
  const isIt = lang === 'it';

  const [name, setName] = useState('');
  const [category, setCategory] = useState<RentalCategory>('commercial_van');
  const [industry, setIndustry] = useState<IndustryType>('vehicles');
  const [identifier, setIdentifier] = useState('');
  const [image, setImage] = useState(PRESET_IMAGES[0].url);
  const [hourlyRate, setHourlyRate] = useState(15);
  const [dailyRate, setDailyRate] = useState(85);
  const [weeklyRate, setWeeklyRate] = useState(480);
  const [securityDeposit, setSecurityDeposit] = useState(600);
  const [status, setStatus] = useState<ItemStatus>('available');
  const [odometerOrHours, setOdometerOrHours] = useState(15000);
  const [fuelOrBatteryLevel, setFuelOrBatteryLevel] = useState(100);
  const [location, setLocation] = useState('Sede Principale - Milano Nord');
  const [featuresStr, setFeaturesStr] = useState('Aria Condizionata, Bluetooth, Retrocamera');
  const [registrationYear, setRegistrationYear] = useState(2024);
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setCategory(editingItem.category);
      setIndustry(editingItem.industry);
      setIdentifier(editingItem.identifier);
      setImage(editingItem.image);
      setHourlyRate(editingItem.hourlyRate);
      setDailyRate(editingItem.dailyRate);
      setWeeklyRate(editingItem.weeklyRate);
      setSecurityDeposit(editingItem.securityDeposit);
      setStatus(editingItem.status);
      setOdometerOrHours(editingItem.odometerOrHours);
      setFuelOrBatteryLevel(editingItem.fuelOrBatteryLevel);
      setLocation(editingItem.location);
      setFeaturesStr(editingItem.features.join(', '));
      setRegistrationYear(editingItem.registrationYear);
      setNotes(editingItem.notes || '');
    } else {
      setName('');
      setIdentifier('');
      setImage(PRESET_IMAGES[0].url);
      setFeaturesStr('Aria Condizionata, Bluetooth, Retrocamera');
      setNotes('');
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const item: RentalItem = {
      id: editingItem?.id || `item-${Date.now()}`,
      name: name.trim(),
      category,
      industry,
      identifier: identifier.trim().toUpperCase(),
      image,
      hourlyRate: Number(hourlyRate),
      dailyRate: Number(dailyRate),
      weeklyRate: Number(weeklyRate),
      securityDeposit: Number(securityDeposit),
      status,
      conditionScore: editingItem?.conditionScore || 95,
      odometerOrHours: Number(odometerOrHours),
      fuelOrBatteryLevel: Number(fuelOrBatteryLevel),
      location,
      features: featuresStr.split(',').map(s => s.trim()).filter(Boolean),
      nextMaintenanceDate: editingItem?.nextMaintenanceDate || '2026-12-31',
      registrationYear: Number(registrationYear),
      notes
    };

    onSave(item);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-amber-500" />
            <h3 className="font-semibold text-slate-900 dark:text-white">
              {editingItem ? (isIt ? 'Modifica Scheda Mezzo' : 'Edit Fleet Item') : (isIt ? 'Aggiungi Nuovo Mezzo alla Flotta' : 'Add New Item to Fleet')}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Nome Modello / Descrizione' : 'Item / Model Name'} *
              </label>
              <input
                type="text"
                required
                placeholder="es. Mercedes Sprinter 314 CDI"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Targa o Numero di Serie / Matricola' : 'License Plate / Serial ID'} *
              </label>
              <input
                type="text"
                required
                placeholder="es. GA-492-KZ o CAT-MINI-08"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono uppercase bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Settore' : 'Industry'}
              </label>
              <select
                value={industry}
                onChange={e => {
                  const val = e.target.value as IndustryType;
                  setIndustry(val);
                  if (val === 'vehicles') setCategory('commercial_van');
                  if (val === 'construction') setCategory('heavy_machinery');
                  if (val === 'events') setCategory('audiovisual');
                  if (val === 'mobility') setCategory('ebike_mobility');
                }}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              >
                <option value="vehicles">{isIt ? 'Autonoleggio & Veicoli' : 'Vehicles'}</option>
                <option value="construction">{isIt ? 'Edilizia & Macchinari' : 'Construction'}</option>
                <option value="events">{isIt ? 'Eventi & Spettacolo' : 'Events'}</option>
                <option value="mobility">{isIt ? 'E-Bike & Mobilità' : 'Mobility'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Categoria Specifica' : 'Category'}
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              >
                <option value="commercial_van">{isIt ? 'Furgone Commerciale' : 'Commercial Van'}</option>
                <option value="automotive">{isIt ? 'Automobile / SUV' : 'Passenger Car'}</option>
                <option value="heavy_machinery">{isIt ? 'Macchinario Pesante' : 'Heavy Machinery'}</option>
                <option value="power_tools">{isIt ? 'Attrezzatura / Elettroutensile' : 'Power Tools'}</option>
                <option value="audiovisual">{isIt ? 'Audio & Video' : 'Audio & Video'}</option>
                <option value="lighting">{isIt ? 'Illuminazione & Tralicci' : 'Lighting'}</option>
                <option value="ebike_mobility">{isIt ? 'E-Bike / Mobilità Elettrica' : 'E-Bike'}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Stato Iniziale' : 'Initial Status'}
              </label>
              <select
                value={status}
                onChange={e => setStatus(e.target.value as any)}
                className="w-full px-2.5 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              >
                <option value="available">{isIt ? 'Disponibile' : 'Available'}</option>
                <option value="rented">{isIt ? 'Noleggiato' : 'Rented'}</option>
                <option value="maintenance">{isIt ? 'In Manutenzione' : 'Maintenance'}</option>
                <option value="reserved">{isIt ? 'Prenotato' : 'Reserved'}</option>
              </select>
            </div>
          </div>

          {/* Preset Image Chooser */}
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1.5">
              {isIt ? 'Fotografia / Immagine di Scheda' : 'Product Photo'}
            </label>
            <div className="grid grid-cols-4 gap-2">
              {PRESET_IMAGES.map((p, i) => (
                <div
                  key={i}
                  onClick={() => setImage(p.url)}
                  className={`cursor-pointer rounded-lg overflow-hidden border-2 transition-all p-1 ${
                    image === p.url ? 'border-amber-500 ring-2 ring-amber-500/30' : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={p.url} alt={p.label} className="w-full h-16 object-cover rounded" />
                  <p className="text-[10px] text-center mt-1 truncate text-slate-600 dark:text-slate-400">{p.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Grid */}
          <div className="grid grid-cols-3 gap-3 p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Tariffa Giorno (€)' : 'Daily Rate (€)'} *
              </label>
              <input
                type="number"
                required
                value={dailyRate}
                onChange={e => setDailyRate(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Tariffa Settimana (€)' : 'Weekly Rate (€)'}
              </label>
              <input
                type="number"
                value={weeklyRate}
                onChange={e => setWeeklyRate(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Cauzione (€)' : 'Deposit (€)'} *
              </label>
              <input
                type="number"
                required
                value={securityDeposit}
                onChange={e => setSecurityDeposit(Number(e.target.value))}
                className="w-full px-2.5 py-1.5 text-xs font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Sede / Filiale Deposito' : 'Branch / Location'}
              </label>
              <input
                type="text"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full px-3 py-1.5 text-xs bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1">
                {isIt ? 'Dotazioni (separate da virgola)' : 'Features (comma separated)'}
              </label>
              <input
                type="text"
                value={featuresStr}
                onChange={e => setFeaturesStr(e.target.value)}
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
              {isIt ? 'Salva Mezzo' : 'Save Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
