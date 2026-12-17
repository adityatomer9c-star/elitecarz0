import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Pause,
  PhoneCall,
  Play,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  DELIVERY_ZONES,
  DeliveryZoneId,
  FLEET_VEHICLES,
  Vehicle,
  buildWhatsAppUrl,
  triggerHaptic,
} from '../data/fleetData';
import { trackLeadConversion } from '../utils/tracking';

interface FleetSlideshowBannerProps {
  selectedZone: DeliveryZoneId;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

function formatInr(value: number): string {
  return `₹${value.toLocaleString('en-IN')}`;
}

export default function FleetSlideshowBanner({
  selectedZone,
  onSelectVehicle,
}: FleetSlideshowBannerProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % FLEET_VEHICLES.length);
    }, 3000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentCar = FLEET_VEHICLES[slideIndex] ?? FLEET_VEHICLES[0];
  const activeZoneName =
    DELIVERY_ZONES.find((z) => z.id === selectedZone)?.name ?? 'Noida';
  const imgFailed = Boolean(failedImages[currentCar.id]);

  const goToSlide = (nextIdx: number) => {
    triggerHaptic(10);
    setSlideIndex((nextIdx + FLEET_VEHICLES.length) % FLEET_VEHICLES.length);
  };

  return (
    <section
      className="bg-[#09090B] text-white py-10 lg:py-12 border-b border-neutral-800"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 space-y-4">
        <div className="relative h-[320px] sm:h-[400px] lg:h-[440px] rounded-xl overflow-hidden border border-neutral-800 bg-neutral-950">
          <button
            type="button"
            onClick={() => {
              triggerHaptic([14, 18, 10]);
              onSelectVehicle(currentCar);
            }}
            aria-label={`Inspect and book ${currentCar.name}`}
            className="block w-full h-full cursor-pointer text-left"
          >
            {!imgFailed ? (
              <img
                key={currentCar.id}
                src={currentCar.image}
                alt={currentCar.imageAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [currentCar.id]: true }))
                }
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-neutral-900 via-black to-neutral-950 flex items-center justify-center p-8 text-white">
                <div className="text-center space-y-2">
                  <p className="font-display text-2xl font-bold">{currentCar.name}</p>
                  <p className="text-sm text-neutral-300">
                    {currentCar.category} · {formatInr(currentCar.rate1To4Days)}/day
                  </p>
                </div>
              </div>
            )}
          </button>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/45 pointer-events-none"
          />

          {/* Top Bar: Counter + Controls */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
            <span className="pointer-events-auto inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-sm border border-white/15 text-xs font-mono font-semibold text-white">
              <span className="text-[#DC2626]">
                {String(slideIndex + 1).padStart(2, '0')} / {FLEET_VEHICLES.length}
              </span>
              <span className="text-neutral-300">
                · {currentCar.category} · {currentCar.seats} Seats
              </span>
            </span>

            <div className="pointer-events-auto flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="haptic-press w-8 h-8 rounded-lg bg-black/75 hover:bg-[#DC2626] backdrop-blur-sm border border-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => goToSlide(slideIndex - 1)}
                aria-label="Previous car"
                className="haptic-press w-8 h-8 rounded-lg bg-black/75 hover:bg-[#DC2626] backdrop-blur-sm border border-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(slideIndex + 1)}
                aria-label="Next car"
                className="haptic-press w-8 h-8 rounded-lg bg-black/75 hover:bg-[#DC2626] backdrop-blur-sm border border-white/15 flex items-center justify-center text-white cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom Bar: Vehicle Details + Lead CTAs */}
          <div className="absolute bottom-5 left-5 right-5 flex flex-col lg:flex-row lg:items-end justify-between gap-4 text-white">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#DC2626] uppercase tracking-wider">
                20-Min Delivery in {activeZoneName} · Touch Car to Lock Rate
              </p>
              <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                {currentCar.name}
              </h1>
              <p className="text-xs sm:text-sm font-mono text-neutral-200 tabular-nums">
                1–4d: {formatInr(currentCar.rate1To4Days)}/day · 5–10d:{' '}
                {formatInr(currentCar.rate5To10Days)}/day · Monthly:{' '}
                {formatInr(currentCar.rateMonthly)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  triggerHaptic([14, 18, 10]);
                  onSelectVehicle(currentCar);
                }}
                className="haptic-press inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-[#DC2626] text-white hover:bg-[#B91C1C] rounded-lg whitespace-nowrap cursor-pointer"
              >
                <span>Book {currentCar.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hi Elite Carz! I saw ${currentCar.name} in the slideshow and want availability in ${activeZoneName}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  triggerHaptic(12);
                  trackLeadConversion({
                    channel: 'whatsapp',
                    location: 'contact_slideshow_whatsapp',
                    carName: currentCar.name,
                    zoneName: activeZoneName,
                    phoneNumber: BRAND_CONFIG.rawPhone,
                    value: currentCar.rate1To4Days,
                  });
                }}
                className="haptic-press inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp {BRAND_CONFIG.rawPhone}</span>
              </a>

              <a
                href={`tel:${BRAND_CONFIG.secondaryRawPhone}`}
                onClick={() => {
                  triggerHaptic(12);
                  trackLeadConversion({
                    channel: 'call',
                    location: 'contact_slideshow_call',
                    carName: currentCar.name,
                    zoneName: activeZoneName,
                    phoneNumber: BRAND_CONFIG.secondaryRawPhone,
                    value: currentCar.rate1To4Days,
                  });
                }}
                className="haptic-press inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold bg-white text-[#09090B] hover:bg-neutral-200 rounded-lg whitespace-nowrap font-mono tabular-nums"
              >
                <PhoneCall className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                <span>Call {BRAND_CONFIG.secondaryRawPhone}</span>
              </a>
            </div>
          </div>
        </div>

        {/* All 13 Cars Thumbnail Strip */}
        <div
          role="tablist"
          aria-label="All 13 Elite Carz slideshow selector"
          className="flex items-center gap-2.5 overflow-x-auto pb-1"
        >
          {FLEET_VEHICLES.map((car, idx) => {
            const isActive = idx === slideIndex;
            return (
              <button
                key={car.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => goToSlide(idx)}
                className={`haptic-press shrink-0 w-28 rounded-lg overflow-hidden border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'border-[#DC2626] ring-2 ring-[#DC2626]/40 bg-neutral-900'
                    : 'border-neutral-800 bg-neutral-950 opacity-75 hover:opacity-100 hover:border-neutral-600'
                }`}
              >
                <div className="h-14 w-full overflow-hidden bg-neutral-900">
                  <img
                    src={car.image}
                    alt={car.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-2 py-1.5">
                  <div className="text-[11px] font-semibold text-white truncate">{car.name}</div>
                  <div className="text-[10px] font-mono text-[#DC2626] tabular-nums">
                    {formatInr(car.rate1To4Days)}/day
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
