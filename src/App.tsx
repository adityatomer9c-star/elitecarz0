import { useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { FleetSection } from './components/FleetSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlideshow } from './components/HeroSlideshow';
import { MapLocationSection } from './components/MapLocationSection';
import { PlansAndRulesSection } from './components/PlansAndRulesSection';
import { QuickBookingBar } from './components/QuickBookingBar';
import { FLEET_CARS, type Vehicle } from './data/fleet';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCar, setSelectedCar] = useState<Vehicle | null>(FLEET_CARS[0]);
  const [selectedMode, setSelectedMode] = useState<'self-drive' | 'chauffeur'>(
    'self-drive'
  );

  const openBooking = (
    car: Vehicle | null = FLEET_CARS[0],
    mode: 'self-drive' | 'chauffeur' = 'self-drive'
  ) => {
    setSelectedCar(car);
    setSelectedMode(mode);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#09090B]">
      <Header onBookNow={() => openBooking(FLEET_CARS[0], 'self-drive')} />

      <main className="flex-1">
        {/* 1. Slideshow Placed at the Very Top */}
        <HeroSlideshow
          onBookCar={(car) => openBooking(car, 'self-drive')}
        />

        {/* 2. Instant Rate Calculator & Key Rental Terms Arranged Below Slideshow */}
        <QuickBookingBar />

        {/* 3. Complete 13-Car Fleet & Daily Tariffs */}
        <FleetSection
          onSelectCar={(car, mode) => openBooking(car, mode)}
        />

        {/* 4. Tariff Tiers, KYC Rules & NCR Reviews */}
        <PlansAndRulesSection
          onOpenBooking={() => openBooking(FLEET_CARS[0], 'self-drive')}
        />

        {/* 5. Interactive Map Hub — Aarza Square 1 */}
        <MapLocationSection />
      </main>

      <Footer />

      <BookingModal
        key={`${selectedCar?.id ?? 'default'}-${selectedMode}-${modalOpen ? 'open' : 'closed'}`}
        isOpen={modalOpen}
        initialCar={selectedCar}
        initialMode={selectedMode}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
