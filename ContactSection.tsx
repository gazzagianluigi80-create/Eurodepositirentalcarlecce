import React, { useState } from 'react';
import { COMPANY_INFO } from '../data/rentalData';
import { Phone, MessageCircle, MapPin, Send, CheckCircle2, Clock } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [dates, setDates] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Also build a WhatsApp link as direct fallback
    const waMsg = encodeURIComponent(
      `Ciao Mirko! Richiesta dal sito Eurodepositi:\n` +
      `Nome: ${name}\n` +
      `Telefono: ${phone}\n` +
      `Periodo: ${dates}\n` +
      `Messaggio: ${message}`
    );
    window.open(`https://wa.me/${COMPANY_INFO.phoneInternational}?text=${waMsg}`, '_blank');
    setSent(true);
  };

  return (
    <section id="contatti" className="py-16 md:py-24 bg-[#080b10]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Contact info directly replicating flyer banner */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <Phone className="w-3.5 h-3.5" />
              Contatto Diretto
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Parla Subito con <span className="text-amber-400">Mirko</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Hai bisogno di un auto per oggi o per le prossime vacanze? Chiama ora o mandami un messaggio su WhatsApp: ti rispondo direttamente senza centralini o attese.
            </p>

            {/* Flyer Big Call Box */}
            <div className="p-6 rounded-2xl bg-linear-to-r from-amber-500/20 via-slate-900 to-slate-900 border-2 border-amber-500/40 space-y-4">
              <span className="text-xs font-black tracking-widest text-amber-400 uppercase block">
                CONTATTAMI
              </span>

              <a
                href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                className="text-3xl sm:text-4xl font-black font-mono text-white hover:text-amber-400 transition-colors flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 fill-slate-950" />
                </div>
                <span>{COMPANY_INFO.phone}</span>
              </a>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <span className="font-extrabold text-amber-400 tracking-wider">
                  MIRKO · LECCE
                </span>
                <span className="text-slate-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  Reperibilità 7 giorni su 7
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-400">
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="font-bold text-white mb-0.5">Zona Operativa</p>
                <p className="text-slate-300 font-medium">{COMPANY_INFO.city} (LE)</p>
                <p className="text-slate-400">{COMPANY_INFO.region}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                <p className="font-bold text-white mb-0.5">Consegna Personalizzata</p>
                <p className="text-slate-300 font-medium">Stazione FS, Aeroporto Brindisi</p>
                <p className="text-slate-400">Domicilio e B&B in Salento</p>
              </div>
            </div>
          </div>

          {/* Right: Quick Request Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-xl">
              <h3 className="text-xl font-bold text-white mb-2">
                Invia una Richiesta Veloce
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Compila i campi: verrai reindirizzato direttamente su WhatsApp con il messaggio pronto da inviare.
              </p>

              {sent ? (
                <div className="p-6 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                  <h4 className="font-bold text-white text-base">Richiesta Pronta!</h4>
                  <p className="text-xs text-slate-300">
                    Se WhatsApp non si è aperto in automatico, clicca qui sotto o chiama direttamente Mirko:
                  </p>
                  <a
                    href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                    className="inline-block px-5 py-2.5 text-xs font-bold text-slate-950 bg-amber-400 rounded-lg"
                  >
                    Chiama 327 2871496
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Il tuo Nome *</label>
                    <input
                      type="text"
                      required
                      placeholder="es. Marco"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-slate-300 mb-1">Numero di Telefono *</label>
                      <input
                        type="tel"
                        required
                        placeholder="es. 340 1234567"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-slate-300 mb-1">Periodo Indicativo</label>
                      <input
                        type="text"
                        placeholder="es. 5-12 Agosto"
                        value={dates}
                        onChange={e => setDates(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Note o modello preferito</label>
                    <textarea
                      rows={3}
                      placeholder="es. Arrivo in treno a Lecce alle 15:00, preferirei la Panda arancione..."
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-white focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 text-xs font-extrabold text-slate-950 bg-linear-to-r from-amber-400 via-amber-500 to-amber-400 hover:from-amber-300 hover:to-amber-500 rounded-xl transition-all shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Invia Richiesta a Mirko</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
