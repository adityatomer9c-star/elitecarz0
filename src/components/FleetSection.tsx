import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  FLEET_CARS,
  formatInr,
  type Vehicle,
  type VehicleCategory,
} from '../data/fleet';
import { VehicleIllustration } from './VehicleIllustration';

interface FleetSectionProps {
  onSelectCar: (car: Vehicle, mode: 'self-drive' | 'chauffeur') => void;
}

const CATEGORIES: Array<'All' | VehicleCategory> = [
  'All',
  'SUV & 4x4',
  '7-Seater MPV',
  'Compact SUV',
  'Hatchback',
];

export function FleetSection({ onSelectCar }: FleetSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | VehicleCategory>(
    'All'
  );
  const [driveMode, setDriveMode] = useState<'self-drive' | 'chauffeur'>(
    'self-drive'
  );
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleCars =
    activeCategory === 'All'
      ? FLEET_CARS
      : FLEET_CARS.filter((car) => car.category === activeCategory);

  return (
    <section id="fleet" className="py-14 sm:py-18 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Section Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#09090B] [text-wrap:balance]">
              Complete 13-Car Fleet &amp; Daily Tariffs
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              Transparent pricing with zero hidden fees. Choose self-drive or
              add a verified NCR chauffeur for corporate and family travel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Self-Drive / Chauffeur Mode Switch */}
            <div className="inline-flex items-center p-1 bg-neutral-200/80 rounded-lg">
              <button
                type="button"
                onClick={() => setDriveMode('self-drive')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  driveMode === 'self-drive'
                    ? 'bg-white text-[#09090B] shadow-xs'
                    : 'text-neutral-600 hover:text-[#09090B]'
                }`}
              >
                Self-Drive Rates
              </button>
              <button
                type="button"
                onClick={() => setDriveMode('chauffeur')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  driveMode === 'chauffeur'
                    ? 'bg-white text-[#09090B] shadow-xs'
                    : 'text-neutral-600 hover:text-[#09090B]'
                }`}
              >
                With Chauffeur
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter vehicles by category"
          className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-4"
        >
          {CATEGORIES.map((category) => {
            const count =
              category === 'All'
                ? FLEET_CARS.length
                : FLEET_CARS.filter((c) => c.category === category).length;
            const active = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#09090B] text-white'
                    : 'bg-white border border-neutral-200 text-neutral-700 hover:border-neutral-400'
                }`}
              >
                {category === 'All' ? `All Cars (${count})` : `${category} (${count})`}
              </button>
            );
          })}
        </div>

        {/* 3-Column Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {visibleCars.map((car) => {
            const hasPhoto = Boolean(car.image) && !failedImages[car.id];
            const daily1To4 =
              driveMode === 'self-drive'
                ? car.rate1To4Days
                : car.rate1To4Days + car.chauffeurRatePerDay;
            const daily5To10 =
              driveMode === 'self-drive'
                ? car.rate5To10Days
                : car.rate5To10Days + car.chauffeurRatePerDay;

            return (
              <article
                key={car.id}
                className="group bg-white border border-neutral-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Media Frame (4:3 / 16:9 Uniform Aspect) */}
                <div className="aspect-[16/10] w-full bg-[#121216] overflow-hidden">
                  {hasPhoto ? (
                    <img
                      src={car.image}
                      alt={car.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [car.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <VehicleIllustration
                      category={car.category}
                      brand={car.brand}
                      model={car.name}
                      accentHex={car.accentHex}
                    />
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-neutral-500">
                      <span>{car.category}</span>
                      <span className="font-mono tabular-nums">
                        Deposit {formatInr(car.securityDeposit)}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-bold text-[#09090B]">
                      {car.name}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-neutral-600">
                      <span>{car.seats} Seats</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.fuelType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.transmission}</span>
                    </div>

                    <p className="text-xs text-neutral-600 leading-relaxed pt-1">
                      {car.highlights[0]}
                    </p>
                  </div>

                  {/* Pricing Footer */}
                  <div className="pt-4 border-t border-neutral-100 space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-left">
                      <div>
                        <div className="text-[11px] text-neutral-500">
                          1–4 Days
                        </div>
                        <div className="font-mono text-sm font-semibold text-[#09090B] tabular-nums">
                          {formatInr(daily1To4)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-neutral-500">
                          5–10 Days
                        </div>
                        <div className="font-mono text-sm font-semibold text-[#DC2626] tabular-nums">
                          {formatInr(daily5To10)}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] text-neutral-500">
                          Monthly
                        </div>
                        <div className="font-mono text-sm font-semibold text-[#09090B] tabular-nums">
                          {formatInr(car.rateMonthly)}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectCar(car, driveMode)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs sm:text-sm font-semibold text-white bg-[#09090B] hover:bg-[#DC2626] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <span>
                        {driveMode === 'self-drive'
                          ? 'Book Self-Drive'
                          : 'Book With Chauffeur'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
