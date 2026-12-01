import React, { useState, useRef, useEffect } from 'react';
import { X, Check, AlertTriangle, ShieldCheck, PenTool, RotateCcw, Plus, Trash2 } from 'lucide-react';
import { Booking, RentalItem, DamageMarker, Inspection, AccessoryCheck } from '../types/rental';
import { formatCurrency } from '../utils/formatters';

interface InspectionModalProps {
  booking: Booking;
  item: RentalItem;
  type: 'pickup' | 'return';
  isOpen: boolean;
  onClose: () => void;
  onSave: (inspection: Inspection) => void;
  lang: 'it' | 'en';
}

export const InspectionModal: React.FC<InspectionModalProps> = ({
  booking,
  item,
  type,
  isOpen,
  onClose,
  onSave,
  lang
}) => {
  const isIt = lang === 'it';
  const [inspectorName, setInspectorName] = useState('Gianluigi Gazza');
  const [odometer, setOdometer] = useState(item.odometerOrHours || 0);
  const [fuelLevel, setFuelLevel] = useState(item.fuelOrBatteryLevel || 100);
  const [cleanliness, setCleanliness] = useState<'clean' | 'dusty' | 'requires_wash'>('clean');
  const [notes, setNotes] = useState('');
  const [penalties, setPenalties] = useState(0);

  const [accessories, setAccessories] = useState<AccessoryCheck[]>([
    { name: isIt ? 'Documenti di circolazione & Assicurazione' : 'Registration & Insurance documents', checked: true },
    { name: isIt ? 'Chiavi e telecomando' : 'Keys & remote fob', checked: true },
    { name: isIt ? 'Kit di sicurezza & triangolo' : 'Safety kit & warning triangle', checked: true },
    { name: isIt ? 'Cavi / Accessori d uso' : 'Cables & standard accessories', checked: true },
    { name: isIt ? 'Ruota di scorta o kit gonfiaggio' : 'Spare wheel / inflator kit', checked: true },
  ]);

  const [selectedView, setSelectedView] = useState<'side' | 'front' | 'rear' | 'top'>('side');
  const [damageMarkers, setDamageMarkers] = useState<DamageMarker[]>([]);
  const [activePinDraft, setActivePinDraft] = useState<{ x: number; y: number } | null>(null);
  const [pinType, setPinType] = useState<DamageMarker['type']>('scratch');
  const [pinSeverity, setPinSeverity] = useState<DamageMarker['severity']>('minor');
  const [pinDescription, setPinDescription] = useState('');
  const [pinCost, setPinCost] = useState(50);

  // Signature canvas
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setOdometer(item.odometerOrHours || 0);
      setFuelLevel(item.fuelOrBatteryLevel || 100);
      setDamageMarkers([]);
      setActivePinDraft(null);
      setHasSignature(false);
      clearSignature();
    }
  }, [isOpen, item]);

  if (!isOpen) return null;

  const handleDiagramClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
    setActivePinDraft({ x, y });
    setPinDescription('');
  };

  const handleConfirmPin = () => {
    if (!activePinDraft) return;
    const newMarker: DamageMarker = {
      id: `dmg-${Date.now()}`,
      x: activePinDraft.x,
      y: activePinDraft.y,
      view: selectedView,
      type: pinType,
      severity: pinSeverity,
      description: pinDescription || (isIt ? 'Anomalia rilevata sulla carrozzeria/scocca' : 'Anomaly on bodywork'),
      estimatedCost: Number(pinCost) || 0
    };
    setDamageMarkers(prev => [...prev, newMarker]);
    setActivePinDraft(null);
  };

  const removeMarker = (id: string) => {
    setDamageMarkers(prev => prev.filter(m => m.id !== id));
  };

  // Canvas drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.beginPath();
    ctx.moveTo(clientX - rect.left, clientY - rect.top);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#0f172a';
    ctx.lineTo(clientX - rect.left, clientY - rect.top);
    ctx.stroke();
    setHasSignature(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
  };

  const handleSave = () => {
    const canvas = canvasRef.current;
    const signatureData = canvas && hasSignature ? canvas.toDataURL('image/png') : undefined;

    const inspection: Inspection = {
      id: `insp-${Date.now()}`,
      bookingId: booking.id,
      itemId: item.id,
      type: type,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      inspectorName: inspectorName || 'Operatore Noleggio',
      odometerReading: Number(odometer),
      fuelOrBatteryLevel: Number(fuelLevel),
      isClean: cleanliness === 'clean',
      cleanlinessLevel: cleanliness,
      accessoriesChecked: accessories,
      damageMarkers: damageMarkers,
      customerSignature: signatureData,
      notes: notes,
      additionalPenalties: Number(penalties) || 0
    };

    onSave(inspection);
  };

  const totalDamageCost = damageMarkers.reduce((acc, curr) => acc + curr.estimatedCost, 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-5xl my-8 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg text-slate-900 dark:text-white">
                {type === 'pickup' 
                  ? (isIt ? 'Verbale di Consegna (Check-out)' : 'Pickup Inspection Report (Check-out)')
                  : (isIt ? 'Verbale di Riconsegna (Check-in)' : 'Return Inspection Report (Check-in)')}
              </span>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                {booking.bookingCode}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {item.name} · {isIt ? 'Targa/Matricola:' : 'ID:'} <span className="font-mono font-medium text-slate-700 dark:text-slate-300">{item.identifier}</span>
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Top row: Metrics & inspector */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                {isIt ? 'Operatore Responsabile' : 'Inspector Name'}
              </label>
              <input
                type="text"
                value={inspectorName}
                onChange={e => setInspectorName(e.target.value)}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                {isIt ? 'Chilometri / Ore d uso' : 'Odometer / Hours'}
              </label>
              <input
                type="number"
                value={odometer}
                onChange={e => setOdometer(Number(e.target.value))}
                className="w-full px-3 py-1.5 text-sm font-mono bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {isIt ? 'Carburante / Batteria' : 'Fuel / Battery'}
                </label>
                <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                  {fuelLevel}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={fuelLevel}
                onChange={e => setFuelLevel(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                {isIt ? 'Stato Pulizia' : 'Cleanliness'}
              </label>
              <select
                value={cleanliness}
                onChange={e => setCleanliness(e.target.value as any)}
                className="w-full px-3 py-1.5 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
              >
                <option value="clean">{isIt ? 'Ottimale / Pulito' : 'Clean / Ready'}</option>
                <option value="dusty">{isIt ? 'Accettabile / Polveroso' : 'Fair / Dusty'}</option>
                <option value="requires_wash">{isIt ? 'Richiede Lavaggio Speciale' : 'Requires Wash'}</option>
              </select>
            </div>
          </div>

          {/* Interactive Visual Blueprint & Pin Sheet */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-amber-500" />
                  {isIt ? 'Mappa Sagoma & Segnalazione Danni Visivi' : 'Visual Damage Mapping & Blueprint'}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isIt ? 'Fai clic sulla sagoma per posizionare un marcatore di danno o graffio.' : 'Click anywhere on the schematic to place a damage marker.'}
                </p>
              </div>

              {/* View selector tabs */}
              <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
                {(['side', 'front', 'rear', 'top'] as const).map(v => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => { setSelectedView(v); setActivePinDraft(null); }}
                    className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                      selectedView === v 
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs' 
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {v === 'side' ? (isIt ? 'Laterale' : 'Side') :
                     v === 'front' ? (isIt ? 'Fronte' : 'Front') :
                     v === 'rear' ? (isIt ? 'Retro' : 'Rear') : (isIt ? 'Tetto/Sopra' : 'Top')}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive schematic canvas container */}
            <div className="relative border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/70 dark:bg-slate-950/50 p-4 min-h-[260px] flex items-center justify-center overflow-hidden">
              <div 
                onClick={handleDiagramClick}
                className="relative w-full max-w-2xl h-56 border border-dashed border-slate-300 dark:border-slate-700 rounded-lg flex items-center justify-center cursor-crosshair select-none bg-radial from-slate-100 to-white dark:from-slate-900 dark:to-slate-950"
              >
                {/* SVG Blueprint illustrations based on selected view */}
                {selectedView === 'side' && (
                  <svg viewBox="0 0 400 180" className="w-full h-full max-h-48 text-slate-400 dark:text-slate-600 stroke-current fill-none stroke-[2]">
                    {/* Van / machinery profile schematic */}
                    <path d="M 40 130 L 70 130 M 130 130 L 270 130 M 330 130 L 360 130" />
                    <circle cx="100" cy="130" r="22" className="stroke-slate-500 dark:stroke-slate-500" />
                    <circle cx="300" cy="130" r="22" className="stroke-slate-500 dark:stroke-slate-500" />
                    <path d="M 40 130 L 40 85 Q 40 65 65 65 L 120 65 L 180 35 L 350 35 Q 365 35 365 50 L 365 130 Z" />
                    <path d="M 125 65 L 175 42 L 230 42 L 230 85 L 125 85 Z" className="stroke-slate-300 dark:stroke-slate-700" />
                    <line x1="230" y1="35" x2="230" y2="130" className="stroke-slate-300 dark:stroke-slate-700" />
                    <line x1="285" y1="35" x2="285" y2="130" className="stroke-slate-300 dark:stroke-slate-700" />
                    <rect x="135" y="95" width="20" height="4" rx="2" className="fill-slate-400" />
                    <rect x="240" y="95" width="20" height="4" rx="2" className="fill-slate-400" />
                  </svg>
                )}

                {selectedView === 'front' && (
                  <svg viewBox="0 0 200 180" className="w-full h-full max-h-48 text-slate-400 dark:text-slate-600 stroke-current fill-none stroke-[2]">
                    <rect x="40" y="40" width="120" height="90" rx="16" />
                    <rect x="50" y="48" width="100" height="40" rx="6" className="stroke-slate-300 dark:stroke-slate-700" />
                    <circle cx="55" cy="105" r="8" className="stroke-amber-400 fill-amber-400/20" />
                    <circle cx="145" cy="105" r="8" className="stroke-amber-400 fill-amber-400/20" />
                    <rect x="75" y="100" width="50" height="18" rx="3" className="stroke-slate-500" />
                    <line x1="80" y1="106" x2="120" y2="106" className="stroke-slate-400" />
                    <line x1="80" y1="112" x2="120" y2="112" className="stroke-slate-400" />
                  </svg>
                )}

                {selectedView === 'rear' && (
                  <svg viewBox="0 0 200 180" className="w-full h-full max-h-48 text-slate-400 dark:text-slate-600 stroke-current fill-none stroke-[2]">
                    <rect x="40" y="40" width="120" height="90" rx="12" />
                    <line x1="100" y1="40" x2="100" y2="130" className="stroke-slate-500" />
                    <rect x="48" y="48" width="46" height="35" rx="4" className="stroke-slate-300 dark:stroke-slate-700" />
                    <rect x="106" y="48" width="46" height="35" rx="4" className="stroke-slate-300 dark:stroke-slate-700" />
                    <rect x="45" y="95" width="10" height="24" rx="2" className="stroke-rose-500 fill-rose-500/30" />
                    <rect x="145" y="95" width="10" height="24" rx="2" className="stroke-rose-500 fill-rose-500/30" />
                    <rect x="80" y="105" width="40" height="15" rx="2" className="stroke-slate-400" />
                  </svg>
                )}

                {selectedView === 'top' && (
                  <svg viewBox="0 0 320 180" className="w-full h-full max-h-48 text-slate-400 dark:text-slate-600 stroke-current fill-none stroke-[2]">
                    <rect x="50" y="40" width="220" height="100" rx="25" />
                    <line x1="100" y1="40" x2="100" y2="140" className="stroke-slate-300 dark:stroke-slate-700" />
                    <line x1="230" y1="40" x2="230" y2="140" className="stroke-slate-300 dark:stroke-slate-700" />
                    <line x1="140" y1="55" x2="190" y2="55" className="stroke-slate-400" />
                    <line x1="140" y1="125" x2="190" y2="125" className="stroke-slate-400" />
                  </svg>
                )}

                {/* Existing markers for this view */}
                {damageMarkers
                  .filter(m => m.view === selectedView)
                  .map((marker, index) => (
                    <div
                      key={marker.id}
                      style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 group"
                      onClick={(e) => { e.stopPropagation(); }}
                    >
                      <div className="w-5 h-5 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center shadow-md animate-bounce ring-2 ring-white dark:ring-slate-900 cursor-pointer">
                        {index + 1}
                      </div>
                      {/* Tooltip on hover */}
                      <div className="hidden group-hover:block absolute bottom-full left-1/2 -translate-x-1/2 mb-2 p-2 bg-slate-900 text-white text-xs rounded-md shadow-lg whitespace-nowrap z-20">
                        <p className="font-semibold">{marker.description}</p>
                        <p className="text-[10px] text-slate-300">
                          {marker.type} · {formatCurrency(marker.estimatedCost)}
                        </p>
                      </div>
                    </div>
                  ))}

                {/* Active draft pin */}
                {activePinDraft && (
                  <div
                    style={{ left: `${activePinDraft.x}%`, top: `${activePinDraft.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg ring-4 ring-amber-400/40 animate-pulse z-20"
                  >
                    <Plus className="w-4 h-4" />
                  </div>
                )}
              </div>

              {/* Pin creation form overlay if clicked */}
              {activePinDraft && (
                <div className="absolute inset-x-4 bottom-4 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl flex flex-wrap items-center gap-3 z-30">
                  <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 whitespace-nowrap">
                    {isIt ? 'Nuovo Danno Posizionato:' : 'New Damage Pin:'}
                  </div>
                  
                  <select
                    value={pinType}
                    onChange={e => setPinType(e.target.value as any)}
                    className="text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md"
                  >
                    <option value="scratch">{isIt ? 'Graffio' : 'Scratch'}</option>
                    <option value="dent">{isIt ? 'Ammaccatura' : 'Dent'}</option>
                    <option value="crack">{isIt ? 'Crepa / Vetro' : 'Crack / Glass'}</option>
                    <option value="stain">{isIt ? 'Macchia / Usura' : 'Stain / Wear'}</option>
                    <option value="missing">{isIt ? 'Parte Mancante' : 'Missing Part'}</option>
                  </select>

                  <select
                    value={pinSeverity}
                    onChange={e => setPinSeverity(e.target.value as any)}
                    className="text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md"
                  >
                    <option value="minor">{isIt ? 'Lieve (< 5cm)' : 'Minor (< 5cm)'}</option>
                    <option value="moderate">{isIt ? 'Medio (5-15cm)' : 'Moderate'}</option>
                    <option value="major">{isIt ? 'Grave (> 15cm / Rottura)' : 'Major / Replacement'}</option>
                  </select>

                  <input
                    type="text"
                    placeholder={isIt ? 'Descrizione dettaglio...' : 'Description notes...'}
                    value={pinDescription}
                    onChange={e => setPinDescription(e.target.value)}
                    className="flex-1 min-w-[160px] text-xs px-2.5 py-1.5 bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md"
                  />

                  <div className="flex items-center gap-1">
                    <span className="text-xs text-slate-500">€</span>
                    <input
                      type="number"
                      placeholder="Costo"
                      value={pinCost}
                      onChange={e => setPinCost(Number(e.target.value))}
                      className="w-20 text-xs px-2 py-1.5 font-mono bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-md"
                    />
                  </div>

                  <div className="flex items-center gap-1 ml-auto">
                    <button
                      type="button"
                      onClick={handleConfirmPin}
                      className="px-3 py-1.5 text-xs font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-md transition-colors"
                    >
                      {isIt ? 'Aggiungi Pin' : 'Confirm Pin'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePinDraft(null)}
                      className="px-2 py-1.5 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                    >
                      {isIt ? 'Annulla' : 'Cancel'}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* List of registered damages */}
            {damageMarkers.length > 0 && (
              <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                <div className="px-3 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 flex justify-between items-center">
                  <span>{isIt ? 'Danni Rilevati in Questo Verbale' : 'Recorded Damages in this Inspection'}</span>
                  <span className="font-mono text-rose-600 dark:text-rose-400">
                    {isIt ? 'Stima Danni Totale:' : 'Total Estimated:'} {formatCurrency(totalDamageCost)}
                  </span>
                </div>
                <div className="divide-y divide-slate-200 dark:divide-slate-800 text-xs">
                  {damageMarkers.map((marker, index) => (
                    <div key={marker.id} className="p-2.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/30">
                      <div className="flex items-center gap-2">
                        <span className="w-4 h-4 rounded-full bg-rose-600 text-white flex items-center justify-center text-[10px] font-bold">
                          {index + 1}
                        </span>
                        <span className="font-medium text-slate-800 dark:text-slate-200">{marker.description}</span>
                        <span className="text-slate-400">·</span>
                        <span className="capitalize text-slate-500">{marker.view}</span>
                        <span className="text-slate-400">·</span>
                        <span className="capitalize text-slate-500">{marker.type} ({marker.severity})</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-medium text-slate-800 dark:text-slate-200">
                          {formatCurrency(marker.estimatedCost)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeMarker(marker.id)}
                          className="text-slate-400 hover:text-rose-500 transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Checklist & Signatures Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Accessories Checklist */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider">
                {isIt ? 'Dotazioni & Accessori di Bordo' : 'Included Accessories & Equipment'}
              </h4>
              <div className="space-y-2 border border-slate-200 dark:border-slate-800 rounded-lg p-3 bg-slate-50/50 dark:bg-slate-800/20">
                {accessories.map((acc, idx) => (
                  <label key={idx} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={acc.checked}
                      onChange={e => {
                        const copy = [...accessories];
                        copy[idx].checked = e.target.checked;
                        setAccessories(copy);
                      }}
                      className="rounded border-slate-300 dark:border-slate-700 text-amber-600 focus:ring-amber-500 w-4 h-4"
                    />
                    <span>{acc.name}</span>
                  </label>
                ))}
              </div>

              {type === 'return' && totalDamageCost > 0 && (
                <div className="p-3 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-lg text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-semibold text-rose-700 dark:text-rose-300">
                    <AlertTriangle className="w-4 h-4" />
                    {isIt ? 'Addebito Franchigia / Trattenuta Cauzione' : 'Deposit Deductions Required'}
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    {isIt 
                      ? `L'importo di ${formatCurrency(totalDamageCost)} sarà scalato dal deposito cauzionale di ${formatCurrency(booking.depositAmount)}.`
                      : `The amount of ${formatCurrency(totalDamageCost)} will be withheld from the deposit of ${formatCurrency(booking.depositAmount)}.`}
                  </p>
                </div>
              )}
            </div>

            {/* Digital Signature Pad */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <PenTool className="w-3.5 h-3.5 text-amber-500" />
                  {isIt ? 'Firma Digitale del Cliente' : 'Customer Digital Signature'}
                </h4>
                <button
                  type="button"
                  onClick={clearSignature}
                  className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" />
                  {isIt ? 'Cancella' : 'Clear'}
                </button>
              </div>

              <div className="relative border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden bg-white shadow-inner">
                <canvas
                  ref={canvasRef}
                  width={420}
                  height={140}
                  className="w-full h-36 cursor-crosshair touch-none"
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                />
                {!hasSignature && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-xs text-slate-400 italic">
                    {isIt ? 'Firma qui con mouse o touch...' : 'Sign here with mouse or touch...'}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-500 dark:text-slate-400 mb-1">
                  {isIt ? 'Note & Osservazioni Aggiuntive' : 'Additional Remarks'}
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder={isIt ? 'Eventuali patti speciali, orario reale rientro...' : 'Special notes...'}
                  className="w-full text-xs px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-md focus:ring-1 focus:ring-amber-500 focus:outline-hidden"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            {isIt ? 'Annulla' : 'Cancel'}
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="px-5 py-2 text-xs font-medium text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm"
          >
            <Check className="w-4 h-4" />
            {isIt ? 'Salva e Registra Verbale' : 'Save & Certify Report'}
          </button>
        </div>
      </div>
    </div>
  );
};
