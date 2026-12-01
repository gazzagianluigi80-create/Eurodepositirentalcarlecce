import React, { useState } from 'react';
import { 
  Search, Plus, LayoutGrid, List, Filter, Edit2, 
  Trash2, CalendarPlus, Fuel, Gauge, MapPin, CheckCircle, Clock, AlertTriangle 
} from 'lucide-react';
import { RentalItem, ItemStatus } from '../types/rental';
import { formatCurrency } from '../utils/formatters';

interface FleetViewProps {
  items: RentalItem[];
  onOpenItemModal: (item?: RentalItem) => void;
  onDeleteItem: (id: string) => void;
  onQuickBookItem: (item: RentalItem) => void;
  lang: 'it' | 'en';
}

export const FleetView: React.FC<FleetViewProps> = ({
  items,
  onOpenItemModal,
  onDeleteItem,
  onQuickBookItem,
  lang
}) => {
  const isIt = lang === 'it';
  const [search, setSearch] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredItems = items.filter(it => {
    const matchesSearch = 
      it.name.toLowerCase().includes(search.toLowerCase()) ||
      it.identifier.toLowerCase().includes(search.toLowerCase()) ||
      it.location.toLowerCase().includes(search.toLowerCase());

    const matchesIndustry = selectedIndustry === 'all' || it.industry === selectedIndustry;
    const matchesStatus = selectedStatus === 'all' || it.status === selectedStatus;

    return matchesSearch && matchesIndustry && matchesStatus;
  });

  const getStatusLabel = (status: ItemStatus) => {
    switch (status) {
      case 'available': return isIt ? 'Disponibile' : 'Available';
      case 'rented': return isIt ? 'In Noleggio' : 'On Rent';
      case 'maintenance': return isIt ? 'In Manutenzione' : 'Maintenance';
      case 'reserved': return isIt ? 'Prenotato' : 'Reserved';
      case 'inspection': return isIt ? 'In Ispezione' : 'In Inspection';
    }
  };

  const getStatusIndicator = (status: ItemStatus) => {
    switch (status) {
      case 'available': return 'text-emerald-600 dark:text-emerald-400 font-semibold';
      case 'rented': return 'text-sky-600 dark:text-sky-400 font-semibold';
      case 'maintenance': return 'text-amber-600 dark:text-amber-400 font-semibold';
      case 'reserved': return 'text-purple-600 dark:text-purple-400 font-semibold';
      case 'inspection': return 'text-rose-600 dark:text-rose-400 font-semibold';
    }
  };

  return (
    <div className="space-y-5">
      {/* Search & Filter Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder={isIt ? 'Cerca modello, targa o matricola...' : 'Search model, plate, or serial...'}
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-lg focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto">
          {/* Segmented Industry Filter */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
            {[
              { id: 'all', label: isIt ? 'Tutti' : 'All' },
              { id: 'vehicles', label: isIt ? 'Veicoli' : 'Vehicles' },
              { id: 'construction', label: isIt ? 'Edilizia' : 'Machinery' },
              { id: 'events', label: isIt ? 'Eventi' : 'Events' },
              { id: 'mobility', label: isIt ? 'E-Bike' : 'Mobility' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setSelectedIndustry(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  selectedIndustry === tab.id
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Status Dropdown */}
          <select
            value={selectedStatus}
            onChange={e => setSelectedStatus(e.target.value)}
            className="px-3 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 border-none rounded-lg text-slate-700 dark:text-slate-300 shrink-0 font-medium cursor-pointer"
          >
            <option value="all">{isIt ? 'Tutti gli Stati' : 'All Statuses'}</option>
            <option value="available">{isIt ? 'Solo Disponibili' : 'Available Only'}</option>
            <option value="rented">{isIt ? 'In Noleggio' : 'On Rent'}</option>
            <option value="maintenance">{isIt ? 'In Manutenzione' : 'Maintenance'}</option>
            <option value="reserved">{isIt ? 'Prenotati' : 'Reserved'}</option>
          </select>

          {/* View mode toggle */}
          <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-lg p-0.5 shrink-0">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-400'}`}
              title="Vista Griglia"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded ${viewMode === 'table' ? 'bg-slate-200 dark:bg-slate-700 text-slate-900 dark:text-white' : 'text-slate-400'}`}
              title="Vista Tabellare"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={() => onOpenItemModal()}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 shadow-xs"
          >
            <Plus className="w-4 h-4" />
            {isIt ? 'Nuovo Mezzo' : 'Add Item'}
          </button>
        </div>
      </div>

      {/* Grid Mode */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all flex flex-col group"
            >
              {/* Image & Status Bar */}
              <div className="relative aspect-4/3 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-slate-900/80 backdrop-blur-xs text-[10px] font-mono text-white">
                  {item.identifier}
                </div>
              </div>

              {/* Item Card Details (Strict Zero-Pill Compliance §1.A: clean text with dividers) */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-1">
                    <span className="capitalize">{item.industry}</span>
                    <span className={getStatusIndicator(item.status)}>
                      {getStatusLabel(item.status)}
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                    {item.name}
                  </h3>

                  {/* Clean unboxed metadata with separators */}
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1.5">
                    <span className="flex items-center gap-1">
                      <Fuel className="w-3 h-3 text-slate-400" />
                      {item.fuelOrBatteryLevel}%
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1 font-mono">
                      <Gauge className="w-3 h-3 text-slate-400" />
                      {item.odometerOrHours} {item.industry === 'vehicles' ? 'km' : 'ore'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.conditionScore}% {isIt ? 'integro' : 'cond'}</span>
                  </div>

                  <p className="text-[11px] text-slate-500 mt-2 line-clamp-1 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                    {item.location}
                  </p>
                </div>

                {/* Price & Action Row */}
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">{isIt ? 'Tariffa giornaliera' : 'Daily rate'}</span>
                    <span className="text-base font-bold font-mono text-slate-900 dark:text-white">
                      {formatCurrency(item.dailyRate)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onQuickBookItem(item)}
                      title={isIt ? 'Prenota questo mezzo' : 'Book this item'}
                      className="p-2 text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors shadow-xs"
                    >
                      <CalendarPlus className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenItemModal(item)}
                      title={isIt ? 'Modifica scheda' : 'Edit details'}
                      className="p-2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(isIt ? 'Confermi eliminazione di questo mezzo?' : 'Delete this item?')) {
                          onDeleteItem(item.id);
                        }
                      }}
                      title={isIt ? 'Elimina' : 'Delete'}
                      className="p-2 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Table Mode */
        <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-3.5 font-semibold">{isIt ? 'Mezzo' : 'Item'}</th>
                  <th className="p-3.5 font-semibold">{isIt ? 'Targa / Matricola' : 'Plate / ID'}</th>
                  <th className="p-3.5 font-semibold">{isIt ? 'Stato' : 'Status'}</th>
                  <th className="p-3.5 font-semibold">{isIt ? 'Km / Ore' : 'Odometer'}</th>
                  <th className="p-3.5 font-semibold">{isIt ? 'Carburante' : 'Fuel'}</th>
                  <th className="p-3.5 font-semibold text-right">{isIt ? 'Tariffa Giorno' : 'Daily'}</th>
                  <th className="p-3.5 font-semibold text-right">{isIt ? 'Cauzione' : 'Deposit'}</th>
                  <th className="p-3.5 font-semibold text-right">{isIt ? 'Azioni' : 'Actions'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                    <td className="p-3.5 flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-8 rounded object-cover border border-slate-200 dark:border-slate-700 shrink-0"
                      />
                      <div>
                        <span className="font-semibold text-slate-900 dark:text-white block">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {item.location}
                        </span>
                      </div>
                    </td>
                    <td className="p-3.5 font-mono text-slate-700 dark:text-slate-300">
                      {item.identifier}
                    </td>
                    <td className="p-3.5">
                      <span className={getStatusIndicator(item.status)}>
                        {getStatusLabel(item.status)}
                      </span>
                    </td>
                    <td className="p-3.5 font-mono text-slate-600 dark:text-slate-400">
                      {item.odometerOrHours} {item.industry === 'vehicles' ? 'km' : 'h'}
                    </td>
                    <td className="p-3.5 font-mono text-slate-600 dark:text-slate-400">
                      {item.fuelOrBatteryLevel}%
                    </td>
                    <td className="p-3.5 text-right font-mono font-semibold text-slate-900 dark:text-white">
                      {formatCurrency(item.dailyRate)}
                    </td>
                    <td className="p-3.5 text-right font-mono text-slate-600 dark:text-slate-400">
                      {formatCurrency(item.securityDeposit)}
                    </td>
                    <td className="p-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onQuickBookItem(item)}
                          className="p-1.5 text-slate-700 dark:text-slate-200 hover:text-amber-600 rounded"
                          title="Prenota"
                        >
                          <CalendarPlus className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onOpenItemModal(item)}
                          className="p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white rounded"
                          title="Modifica"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(isIt ? 'Eliminare questo mezzo?' : 'Delete item?')) {
                              onDeleteItem(item.id);
                            }
                          }}
                          className="p-1.5 text-slate-400 hover:text-rose-600 rounded"
                          title="Elimina"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
