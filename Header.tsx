import React from 'react';
import { Plus, Sun, Moon, Globe } from 'lucide-react';
import { Language } from '../utils/i18n';

interface HeaderProps {
  currentTab: string;
  onSelectTab: (tab: string) => void;
  onNewBooking: () => void;
  lang: Language;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleDark: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  onNewBooking,
  lang,
  onToggleLang,
  isDark,
  onToggleDark
}) => {
  const isIt = lang === 'it';

  const navLinks = [
    { id: 'dashboard', label: isIt ? 'Dashboard' : 'Dashboard' },
    { id: 'fleet', label: isIt ? 'Flotta' : 'Fleet' },
    { id: 'timeline', label: isIt ? 'Calendario' : 'Timeline' },
    { id: 'bookings', label: isIt ? 'Prenotazioni' : 'Bookings' },
    { id: 'customers', label: isIt ? 'Clienti' : 'Customers' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 no-print">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark in display face */}
        <button
          onClick={() => onSelectTab('dashboard')}
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity flex items-center gap-1.5"
        >
          <span className="text-amber-500">Rent</span>Flow Pro
        </button>

        {/* Zone 2: 4-5 clean single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navLinks.map(link => {
            const isActive = currentTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => onSelectTab(link.id)}
                className={`whitespace-nowrap shrink-0 py-1 transition-colors relative ${
                  isActive
                    ? 'text-slate-900 dark:text-white font-semibold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-500 rounded-full" />
                )}
              </button>
            );
          })}
          <button
            onClick={() => onSelectTab('inspections')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors relative ${
              currentTab === 'inspections'
                ? 'text-slate-900 dark:text-white font-semibold'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {isIt ? 'Ispezioni' : 'Inspections'}
            {currentTab === 'inspections' && (
              <span className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-500 rounded-full" />
            )}
          </button>
        </nav>

        {/* Zone 3: 1 primary action button + utility icons */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleLang}
            title={isIt ? 'Passa all inglese' : 'Switch to Italian'}
            className="p-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1"
          >
            <Globe className="w-4 h-4" />
            <span className="font-mono uppercase">{lang}</span>
          </button>

          <button
            onClick={onToggleDark}
            title={isDark ? 'Tema Chiaro' : 'Tema Scuro'}
            className="p-1.5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onNewBooking}
            className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 dark:bg-amber-600 dark:hover:bg-amber-500 rounded-lg transition-colors flex items-center gap-1.5 shadow-sm whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{isIt ? 'Nuovo Noleggio' : 'New Rental'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
