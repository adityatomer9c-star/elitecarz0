import { useState, type FormEvent } from 'react';
import { PhoneCall, Send } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  FLEET_CARS,
  formatInr,
  SERVICE_ZONES,
} from '../data/fleet';

type DurationKey = '1-4' | '5-10' | 'monthly';

export function QuickBookingBar() {
  const [selectedCarId, setSelectedCarId] = useState(FLEET_CARS[0].id);
  const [duration, setDuration] = useState<DurationKey>('1-4');
  const [zoneId, setZoneId] = useState(SERVICE_ZONES[0].id);
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedMsg, setSubmittedMsg] = useState('');

  const selectedCar =
    FLEET_CARS.find((c) => c.id === selectedCarId) ?? FLEET_CARS[0];
  const selectedZone =
    SERVICE_ZONES.find((z) => z.id === zoneId) ?? SERVICE_ZONES[0];

  const activeRateLabel =
    duration === '1-4'
      ? `${formatInr(selectedCar.rate1To4Days)} / day`
      : duration === '5-10'
        ? `${formatInr(selectedCar.rate5To10Days)} / day`
        : `${formatInr(selectedCar.rateMonthly)} / month`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length < 10) {
      setErrorMsg('Please enter a valid 10-digit WhatsApp or mobile number.');
      setSubmittedMsg('');
      return;
    }
    setErrorMsg('');

    const planText =
      duration === '1-4'
        ? '1 to 4 Days'
        : duration === '5-10'
          ? '5 to 10 Days Saver'
          : 'Monthly Plan';

    const message = `Hi Elite Carz! I want to book ${selectedCar.name} (${planText}, ${activeRateLabel}). Pickup/Delivery: ${selectedZone.name}. My contact number is ${cleaned}.`;
    setSubmittedMsg(
      `Quote ready for ${selectedCar.name} at ${activeRateLabel} from ${selectedZone.name}. Opening WhatsApp...`
    );
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      aria-label="Instant Rate Calculator and Rental Highlights"
      className="bg-white border-b border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Top Row: Brand Proposition + Instant Callback Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-5 space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#09090B] [text-wrap:balance]">
              {BUSINESS_INFO.tagline}. Rates Start ₹1,800/Day.
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 leading-relaxed">
              13 inspected hatchbacks, compact SUVs, Thar, Scorpio &amp; Innova
              available for pickup at{' '}
              <strong className="text-[#09090B]">
                {BUSINESS_INFO.primaryHubName}
              </strong>{' '}
              or rapid doorstep delivery across Noida, Gaur City &amp; Delhi NCR.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-[#FAFAFA] border border-neutral-200 rounded-xl p-4 sm:p-5 space-y-3.5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-semibold text-[#09090B]">
                Instant Rate &amp; WhatsApp Callback
              </span>
              <span className="text-xs font-mono tabular-nums text-[#DC2626] font-semibold">
                {activeRateLabel} · Deposit {formatInr(selectedCar.securityDeposit)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <select
                aria-label="Select vehicle"
                value={selectedCarId}
                onChange={(e) => setSelectedCarId(e.target.value)}
                className="sm:col-span-4 px-3 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                {FLEET_CARS.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name}
                  </option>
                ))}
              </select>

              <select
                aria-label="Select duration plan"
                value={duration}
                onChange={(e) => setDuration(e.target.value as DurationKey)}
                className="sm:col-span-3 px-3 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="1-4">1–4 Days</option>
                <option value="5-10">5–10 Days Saver</option>
                <option value="monthly">Monthly Plan</option>
              </select>

              <select
                aria-label="Select pickup or delivery location"
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                className="sm:col-span-5 px-3 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                {SERVICE_ZONES.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <input
                type="tel"
                aria-label="Enter 10-digit WhatsApp or mobile number"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter 10-digit WhatsApp / Mobile number"
                className="sm:col-span-6 px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded-lg text-[#09090B] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />

              <button
                type="submit"
                className="sm:col-span-4 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </button>

              <a
                href={`tel:${BUSINESS_INFO.rawPhone}`}
                className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-sm font-semibold text-[#09090B] bg-white border border-neutral-300 hover:border-neutral-500 rounded-lg transition-colors whitespace-nowrap"
              >
                <PhoneCall className="w-4 h-4 text-[#DC2626] shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-[#DC2626]">
                {errorMsg}
              </p>
            )}
            {submittedMsg && !errorMsg && (
              <p className="text-xs font-medium text-emerald-700">
                {submittedMsg}
              </p>
            )}
          </form>
        </div>

        {/* Full-Width 4-Column Rental Transparency Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-6 border-t border-neutral-200">
          <div className="space-y-1">
            <div className="text-xs text-neutral-500 font-medium">
              Daily KM Allowance
            </div>
            <div className="font-mono text-base sm:text-lg font-semibold text-[#09090B] tabular-nums">
              {BUSINESS_INFO.kmLimitPerDay} km / day
            </div>
            <div className="text-xs text-neutral-600">
              Pooled across multi-day trips
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-neutral-500 font-medium">
              Extra Distance Rate
            </div>
            <div className="font-mono text-base sm:text-lg font-semibold text-[#09090B] tabular-nums">
              ₹{BUSINESS_INFO.extraKmRate} / km
            </div>
            <div className="text-xs text-neutral-600">
              Flat across all 13 vehicles
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-neutral-500 font-medium">
              Fuel &amp; FASTag Policy
            </div>
            <div className="font-display text-base sm:text-lg font-semibold text-[#09090B]">
              Same to Same
            </div>
            <div className="text-xs text-neutral-600">
              Active FASTag on all cars
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-neutral-500 font-medium">
              Refundable Security
            </div>
            <div className="font-mono text-base sm:text-lg font-semibold text-[#09090B] tabular-nums">
              ₹5,000 – ₹10,000
            </div>
            <div className="text-xs text-neutral-600">
              Instant UPI return on handover
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
