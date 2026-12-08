import { BUSINESS_INFO } from '../data/fleet';
import { BrandMark } from './BrandMark';

export function Footer() {
  return (
    <footer className="bg-[#09090B] text-neutral-400 border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-start gap-3">
          <BrandMark size={36} />
          <div className="space-y-1">
            <div className="font-display text-lg font-bold text-white tracking-tight">
              ELITE <span className="text-[#DC2626]">CARZ</span>
            </div>
            <p className="text-xs text-neutral-400">
              {BUSINESS_INFO.primaryHubAddress}
            </p>
            <p className="text-xs text-neutral-500">
              {BUSINESS_INFO.serviceAreaLabel}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs">
          <a href="#slideshow" className="hover:text-white transition-colors">
            Slideshow
          </a>
          <a href="#fleet" className="hover:text-white transition-colors">
            Cars &amp; Rates
          </a>
          <a href="#rules" className="hover:text-white transition-colors">
            Rules &amp; KYC
          </a>
          <a href="#map" className="hover:text-white transition-colors">
            Aarza Square 1 Map
          </a>
          <a
            href={`tel:${BUSINESS_INFO.rawPhone}`}
            className="font-mono text-white hover:text-[#DC2626] transition-colors"
          >
            {BUSINESS_INFO.displayPhone}
          </a>
        </div>
      </div>

      <div className="border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-500">
          <span>
            &copy; {new Date().getFullYear()} {BUSINESS_INFO.brandName} ·{' '}
            {BUSINESS_INFO.ownerName}
          </span>
          <span>
            {BUSINESS_INFO.kmLimitPerDay} km/day included · Extra ₹
            {BUSINESS_INFO.extraKmRate}/km · Same-to-Same Fuel
          </span>
        </div>
      </div>
    </footer>
  );
}
