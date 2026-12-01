import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { FleetSection } from './components/FleetSection';
import { QuickQuoteCalculator } from './components/QuickQuoteCalculator';
import { SalentoCoverage } from './components/SalentoCoverage';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FlyerModal } from './components/FlyerModal';
import { MobileCallBar } from './components/MobileCallBar';

import { CARS_DATA, CarModel } from './data/rentalData';

export default function App() {
  const [selectedCar, setSelectedCar] = useState<CarModel>(CARS_DATA[0]);
  const [isFlyerModalOpen, setIsFlyerModalOpen] = useState(false);

  const handleSelectCarForQuote = (car: CarModel) => {
    setSelectedCar(car);
    const element = document.getElementById('preventivo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0f17] text-slate-100 selection:bg-amber-500 selection:text-black">
      {/* Top Navbar */}
      <Navbar onOpenFlyer={() => setIsFlyerModalOpen(true)} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenFlyer={() => setIsFlyerModalOpen(true)} />

        {/* 3 Core Pillars from the Flyer */}
        <Features />

        {/* Fleet Section (Panda Models 1.2 Benzina) */}
        <FleetSection onSelectCarForQuote={handleSelectCarForQuote} />

        {/* Interactive Instant Quote Calculator */}
        <QuickQuoteCalculator
          selectedCar={selectedCar}
          onSelectCar={setSelectedCar}
        />

        {/* Salento Delivery & Coverage Area */}
        <SalentoCoverage />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Direct Contact & WhatsApp Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Call / WhatsApp Bar for Mobile */}
      <MobileCallBar />

      {/* Full Flyer Modal */}
      <FlyerModal
        isOpen={isFlyerModalOpen}
        onClose={() => setIsFlyerModalOpen(false)}
      />
    </div>
  );
}
