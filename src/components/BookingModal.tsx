import { useState, type FormEvent } from 'react';
import { PhoneCall, Send, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  FLEET_CARS,
  formatInr,
  SERVICE_ZONES,
  type Vehicle,
} from '../data/fleet';

interface BookingModalProps {
  isOpen: boolean;
  initialCar: Vehicle | null;
  initialMode?: 'self-drive' | 'chauffeur';
  onClose: () => void;
}

export function BookingModal({
  isOpen,
  initialCar,
  initialMode = 'self-drive',
  onClose,
}: BookingModalProps) {
  const [carId, setCarId] = useState(initialCar?.id ?? FLEET_CARS[0].id);
  const [mode, setMode] = useState<'self-drive' | 'chauffeur'>(initialMode);
  const [plan, setPlan] = useState<'1-4' | '5-10' | 'monthly'>('1-4');
  const [zoneId, setZoneId] = useState(SERVICE_ZONES[0].id);
  const [pickupDate, setPickupDate] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const selectedCar = FLEET_CARS.find((c) => c.id === carId) ?? FLEET_CARS[0];
  const selectedZone =
    SERVICE_ZONES.find((z) => z.id === zoneId) ?? SERVICE_ZONES[0];

  const baseRate =
    plan === '1-4'
      ? selectedCar.rate1To4Days
      : plan === '5-10'
        ? selectedCar.rate5To10Days
        : selectedCar.rateMonthly;

  const displayRate =
    plan === 'monthly'
      ? baseRate
      : mode === 'chauffeur'
        ? baseRate + selectedCar.chauffeurRatePerDay
        : baseRate;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/\D/g, '');
    if (!customerName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit mobile / WhatsApp number.');
      return;
    }
    setErrorMsg('');

    const planText =
      plan === '1-4'
        ? '1–4 Days'
        : plan === '5-10'
          ? '5–10 Days Saver'
          : 'Monthly Plan';
    const modeText = mode === 'self-drive' ? 'Self-Drive' : 'With Chauffeur';
    const rateSuffix = plan === 'monthly' ? '/month' : '/day';

    const message = `Hi Elite Carz! Booking Inquiry:\n- Name: ${customerName.trim()}\n- Phone: ${cleanedPhone}\n- Car: ${selectedCar.name} (${modeText})\n- Plan: ${planText} (${formatInr(displayRate)}${rateSuffix})\n- Pickup / Hub: ${selectedZone.name}${pickupDate ? `\n- Pickup Date: ${pickupDate}` : ''}`;

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs"
    >
      <div className="bg-white border border-neutral-200 rounded-xl w-full max-w-lg overflow-hidden shadow-2xl">
        <div className="bg-[#09090B] text-white px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <h2 id="booking-modal-title" className="font-display text-lg font-bold">
              Reserve Your Vehicle
            </h2>
            <p className="text-xs text-neutral-400">
              Pickup at {BUSINESS_INFO.primaryHubName} or NCR doorstep delivery
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-lg border border-neutral-800 flex items-center justify-center text-neutral-300 hover:bg-neutral-800 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                Select Car
              </label>
              <select
                value={carId}
                onChange={(e) => setCarId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                {FLEET_CARS.map((car) => (
                  <option key={car.id} value={car.id}>
                    {car.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                Drive Mode
              </label>
              <select
                value={mode}
                onChange={(e) =>
                  setMode(e.target.value as 'self-drive' | 'chauffeur')
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="self-drive">Self-Drive</option>
                <option value="chauffeur">With Chauffeur</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                Tariff Plan
              </label>
              <select
                value={plan}
                onChange={(e) =>
                  setPlan(e.target.value as '1-4' | '5-10' | 'monthly')
                }
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                <option value="1-4">1–4 Days</option>
                <option value="5-10">5–10 Days Saver</option>
                <option value="monthly">Monthly Plan</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                Pickup Hub / Zone
              </label>
              <select
                value={zoneId}
                onChange={(e) => setZoneId(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              >
                {SERVICE_ZONES.map((zone) => (
                  <option key={zone.id} value={zone.id}>
                    {zone.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                Your Name
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Full name"
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                WhatsApp / Phone
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit number"
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-neutral-700">
                Pickup Date
              </label>
              <input
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FAFAFA] border border-neutral-300 rounded-lg text-[#09090B] focus:outline-none focus:ring-2 focus:ring-[#DC2626]"
              />
            </div>
          </div>

          <div className="bg-[#FAFAFA] border border-neutral-200 rounded-lg px-4 py-3 flex items-center justify-between text-xs">
            <span className="text-neutral-600">
              Refundable Deposit:{' '}
              <strong className="font-mono text-[#09090B] tabular-nums">
                {formatInr(selectedCar.securityDeposit)}
              </strong>
            </span>
            <span className="font-mono text-sm font-bold text-[#DC2626] tabular-nums">
              {formatInr(displayRate)}
              {plan === 'monthly' ? ' / mo' : ' / day'}
            </span>
          </div>

          {errorMsg && (
            <p role="alert" className="text-xs font-medium text-[#DC2626]">
              {errorMsg}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <button
              type="submit"
              className="sm:col-span-2 inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Confirm on WhatsApp</span>
            </button>

            <a
              href={`tel:${BUSINESS_INFO.rawPhone}`}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-sm font-semibold text-[#09090B] bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-[#DC2626]" aria-hidden="true" />
              <span>Call Desk</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
