import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { BUSINESS_INFO, FLEET_CARS, formatInr, type Vehicle } from '../data/fleet';
import { VehicleIllustration } from './VehicleIllustration';

interface HeroSlideshowProps {
  onBookCar: (car: Vehicle) => void;
}

const SLIDESHOW_CARS = FLEET_CARS.slice(0, 12);

export function HeroSlideshow({ onBookCar }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDESHOW_CARS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentCar = SLIDESHOW_CARS[activeIndex] ?? SLIDESHOW_CARS[0];

  const goTo = (nextIdx: number) => {
    const total = SLIDESHOW_CARS.length;
    setActiveIndex(((nextIdx % total) + total) % total);
  };

  return (
    <section
      id="slideshow"
      aria-label="Featured Fleet Slideshow"
      className="relative bg-[#09090B] text-white overflow-hidden"
    >
      {/* Full-Width Hero Slideshow Stage at the Very Top */}
      <div className="relative w-full h-[500px] sm:h-[560px] lg:h-[620px]">
        {SLIDESHOW_CARS.map((car, idx) => {
          const isActive = idx === activeIndex;
          const imgFailed = Boolean(failedImages[car.id]);

          return (
            <div
              key={car.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {car.image && !imgFailed ? (
                <img
                  src={car.image}
                  alt={car.imageAlt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [car.id]: true }))
                  }
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <VehicleIllustration
                  category={car.category}
                  brand={car.brand}
                  model={car.name}
                  accentHex={car.accentHex}
                />
              )}

              {/* Measured Multi-Stop Scrim for Guaranteed WCAG AA Contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/45 to-[#09090B]/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#09090B]/85 via-[#09090B]/30 to-transparent" />
            </div>
          );
        })}

        {/* Slideshow Foreground Overlay */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 py-8 sm:py-12 flex flex-col justify-between">
          {/* Top Controls Row */}
          <div className="flex items-center justify-between gap-4">
            <div className="text-xs sm:text-sm font-mono tabular-nums text-neutral-200 flex items-center gap-2">
              <span className="text-[#DC2626] font-semibold">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(SLIDESHOW_CARS.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{currentCar.category}</span>
              <span aria-hidden="true" className="hidden sm:inline">
                ·
              </span>
              <span className="hidden sm:inline text-neutral-300">
                {BUSINESS_INFO.primaryHubShort}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="w-10 h-10 rounded-lg bg-black/65 hover:bg-[#DC2626] border border-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <Play className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex - 1)}
                aria-label="Previous featured car"
                className="w-10 h-10 rounded-lg bg-black/65 hover:bg-[#DC2626] border border-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goTo(activeIndex + 1)}
                aria-label="Next featured car"
                className="w-10 h-10 rounded-lg bg-black/65 hover:bg-[#DC2626] border border-white/15 backdrop-blur-sm flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom Content Overlay: Headline + Active Vehicle Spotlight */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs sm:text-sm font-medium text-neutral-200 tracking-wide">
                Self-Drive &amp; Chauffeur Fleet
                <span className="mx-2 text-neutral-500" aria-hidden="true">
                  ·
                </span>
                Aarza Square 1 &amp; Delhi NCR
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                {currentCar.name}
              </h1>

              <p className="text-sm sm:text-base text-neutral-200 max-w-xl leading-relaxed">
                {currentCar.highlights[0]}. {BUSINESS_INFO.tagline} with instant
                pickup from {BUSINESS_INFO.primaryHubName} or doorstep delivery
                across Noida, Gaur City &amp; Ghaziabad.
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm font-mono tabular-nums text-neutral-200 pt-1">
                <span>
                  1–4 Days:{' '}
                  <strong className="text-white">
                    {formatInr(currentCar.rate1To4Days)}/day
                  </strong>
                </span>
                <span className="text-neutral-500" aria-hidden="true">
                  ·
                </span>
                <span>
                  5–10 Days:{' '}
                  <strong className="text-white">
                    {formatInr(currentCar.rate5To10Days)}/day
                  </strong>
                </span>
                <span className="text-neutral-500" aria-hidden="true">
                  ·
                </span>
                <span>
                  Monthly:{' '}
                  <strong className="text-white">
                    {formatInr(currentCar.rateMonthly)}
                  </strong>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onBookCar(currentCar)}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Book {currentCar.name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href="#map"
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm rounded-lg transition-colors whitespace-nowrap shrink-0"
              >
                <MapPin className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
                <span>Aarza Square 1 Map</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Interactive Photo Thumbnail Selector Strip */}
      <div className="border-t border-neutral-800 bg-[#09090B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div
            role="tablist"
            aria-label="Select car slide"
            className="flex items-stretch gap-2.5 overflow-x-auto pb-1"
          >
            {SLIDESHOW_CARS.map((car, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={car.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg border transition-colors shrink-0 cursor-pointer text-left ${
                    isSelected
                      ? 'bg-neutral-900 border-[#DC2626] text-white'
                      : 'bg-neutral-950/60 border-neutral-800/80 text-neutral-400 hover:text-white hover:border-neutral-700'
                  }`}
                >
                  {car.image && (
                    <img
                      src={car.image}
                      alt={car.name}
                      referrerPolicy="no-referrer"
                      className="w-12 h-8 rounded object-cover shrink-0 bg-neutral-800"
                    />
                  )}
                  <div className="min-w-0 pr-1">
                    <div className="text-xs font-semibold whitespace-nowrap text-inherit">
                      {car.name}
                    </div>
                    <div className="text-[11px] font-mono tabular-nums text-neutral-400 whitespace-nowrap">
                      {formatInr(car.rate5To10Days)}/day+
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
