import tharImg from '../assets/images/hero_mahindra_thar_1796721299789.jpg';
import innovaImg from '../assets/images/hero_toyota_innova_1796721299134.jpg';
import scorpioImg from '../assets/images/hero_mahindra_scorpio_1796721300983.jpg';
import cretaImg from '../assets/images/hero_hyundai_creta_1796721301681.jpg';
import brezzaImg from '../assets/images/hero_maruti_brezza_1796721301398.jpg';
import swiftImg from '../assets/images/hero_maruti_swift_1796721300608.jpg';
import xuv500Img from '../assets/images/car_mahindra_xuv500_1796733689608.jpg';
import ertigaImg from '../assets/images/car_maruti_ertiga_1796733691515.jpg';
import xuv300Img from '../assets/images/car_mahindra_xuv300_1796733691174.jpg';
import ecosportImg from '../assets/images/car_ford_ecosport_1796733691323.jpg';
import venueImg from '../assets/images/car_hyundai_venue_1796733692032.jpg';
import balenoImg from '../assets/images/car_maruti_baleno_1796733692534.jpg';

export type VehicleCategory =
  | 'SUV & 4x4'
  | '7-Seater MPV'
  | 'Compact SUV'
  | 'Hatchback';

export interface Vehicle {
  id: string;
  name: string;
  brand: string;
  category: VehicleCategory;
  rate1To4Days: number;
  rate5To10Days: number;
  rateMonthly: number;
  chauffeurRatePerDay: number;
  securityDeposit: number;
  extraKmRate: number;
  transmission: string;
  seats: number;
  fuelType: string;
  mileageAllowance: string;
  selfDriveAvailable: boolean;
  chauffeurAvailable: boolean;
  featured?: boolean;
  image?: string;
  imageAlt: string;
  accentHex: string;
  highlights: string[];
}

export interface ServiceZone {
  id: string;
  name: string;
  searchQuery: string;
  etaText: string;
  coverageNote: string;
  isPrimaryHub?: boolean;
}

export interface TariffPlan {
  id: string;
  name: string;
  cadence: string;
  priceLabel: string;
  summary: string;
  perks: string[];
}

export interface Testimonial {
  quote: string;
  author: string;
  area: string;
  vehicle: string;
  tripType: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const BUSINESS_INFO = {
  brandName: 'Elite Carz',
  ownerName: 'Kunal Nagar',
  tagline: 'Drive Your Own Story',
  primaryHubName: 'Aarza Square 1',
  primaryHubShort: 'Aarza Square 1, Greater Noida West',
  primaryHubAddress:
    'Aarza Square 1, Sector 4, Greater Noida West (Gaur City), Uttar Pradesh 201009',
  primaryHubSearchQuery:
    'Aarza Square 1, Sector 4, Greater Noida West, Uttar Pradesh, India',
  whatsappDigits: '918743007876',
  displayPhone: '+91 87430 07876',
  rawPhone: '8743007876',
  secondaryWhatsappDigits: '918744007500',
  secondaryDisplayPhone: '+91 87440 07500',
  secondaryRawPhone: '8744007500',
  email: 'Elitecarz29@gmail.com',
  serviceAreaLabel:
    'Aarza Square 1 · Gaur City · Noida · Greater Noida · Ghaziabad · Delhi NCR',
  kmLimitPerDay: 250,
  extraKmRate: 12,
  fuelPolicy: 'Same to Same (As received)',
  depositRangeLabel: '₹5,000 – ₹10,000 (Refundable)',
} as const;

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildWhatsAppUrl(
  message: string,
  digits: string = BUSINESS_INFO.whatsappDigits
): string {
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_ZONES: ServiceZone[] = [
  {
    id: 'aarza-square-1',
    name: 'Aarza Square 1 (Main Hub)',
    searchQuery:
      'Aarza Square 1, Sector 4, Greater Noida West, Uttar Pradesh, India',
    etaText: 'Main Hub · Free Pickup',
    coverageNote:
      'Aarza Square 1, Sector 4, Greater Noida West (Near Gaur Chowk)',
    isPrimaryHub: true,
  },
  {
    id: 'gaur-city',
    name: 'Gaur City 1 & 2',
    searchQuery: 'Gaur City, Greater Noida West, Uttar Pradesh, India',
    etaText: '10–15 min delivery',
    coverageNote: 'Gaur City 1 & 2, Gaur Chowk & Noida Extension',
  },
  {
    id: 'noida',
    name: 'Noida',
    searchQuery: 'Noida, Uttar Pradesh, India',
    etaText: '20–30 min delivery',
    coverageNote: 'Sector 18, Sector 62, Sector 137 & Noida Expressway',
  },
  {
    id: 'greater-noida',
    name: 'Greater Noida',
    searchQuery: 'Greater Noida, Uttar Pradesh, India',
    etaText: '25–35 min delivery',
    coverageNote: 'Pari Chowk, Alpha/Beta/Gamma Sectors & Yamuna Expressway',
  },
  {
    id: 'ghaziabad',
    name: 'Ghaziabad',
    searchQuery: 'Ghaziabad, Uttar Pradesh, India',
    etaText: '25–40 min delivery',
    coverageNote: 'Indirapuram, Vaishali, Raj Nagar Extension & Kaushambi',
  },
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR & IGI Airport',
    searchQuery: 'Connaught Place, New Delhi, India',
    etaText: '35–50 min delivery',
    coverageNote: 'South Delhi, Central Delhi, Gurgaon & IGI T1/T3',
  },
];

export const FLEET_CARS: Vehicle[] = [
  {
    id: 'mahindra-thar',
    name: 'Mahindra Thar 4x4',
    brand: 'Mahindra',
    category: 'SUV & 4x4',
    rate1To4Days: 4500,
    rate5To10Days: 4000,
    rateMonthly: 70000,
    chauffeurRatePerDay: 1100,
    securityDeposit: 10000,
    extraKmRate: 12,
    transmission: 'Automatic / 4x4',
    seats: 4,
    fuelType: 'Diesel / Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    featured: true,
    image: tharImg,
    imageAlt:
      'Black Mahindra Thar 4x4 hard-top SUV ready for highway and hill drives',
    accentHex: '#18181B',
    highlights: [
      'True 4x4 hard-top SUV for hills, Ladakh & weekend drives',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Most booked adventure SUV from our Aarza Square 1 hub',
    ],
  },
  {
    id: 'toyota-innova',
    name: 'Toyota Innova Crysta',
    brand: 'Toyota',
    category: '7-Seater MPV',
    rate1To4Days: 4000,
    rate5To10Days: 3500,
    rateMonthly: 65000,
    chauffeurRatePerDay: 1000,
    securityDeposit: 10000,
    extraKmRate: 12,
    transmission: 'Automatic / Manual',
    seats: 7,
    fuelType: 'Diesel / Hybrid',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    featured: true,
    image: innovaImg,
    imageAlt: 'Silver Toyota Innova Crysta 7-seater MPV in Delhi NCR',
    accentHex: '#71717A',
    highlights: [
      'Plush captain seats for highway & IGI Airport routes',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'All-India permit & active FASTag pre-installed',
    ],
  },
  {
    id: 'mahindra-scorpio-n',
    name: 'Mahindra Scorpio / Scorpio-N',
    brand: 'Mahindra',
    category: 'SUV & 4x4',
    rate1To4Days: 4500,
    rate5To10Days: 4000,
    rateMonthly: 70000,
    chauffeurRatePerDay: 1100,
    securityDeposit: 10000,
    extraKmRate: 12,
    transmission: 'Automatic / Manual',
    seats: 7,
    fuelType: 'Diesel',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    featured: true,
    image: scorpioImg,
    imageAlt: 'Napoli Black Mahindra Scorpio-N 7-seater SUV ready for rental',
    accentHex: '#27272A',
    highlights: [
      'Commanding 7-seater SUV presence for VIP & hill trips',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Sanitized cabin with dual-zone AC before every handover',
    ],
  },
  {
    id: 'hyundai-creta',
    name: 'Hyundai Creta',
    brand: 'Hyundai',
    category: 'Compact SUV',
    rate1To4Days: 2500,
    rate5To10Days: 2200,
    rateMonthly: 50000,
    chauffeurRatePerDay: 950,
    securityDeposit: 7000,
    extraKmRate: 12,
    transmission: 'Automatic / Manual',
    seats: 5,
    fuelType: 'Diesel / Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    featured: true,
    image: cretaImg,
    imageAlt: 'Phantom Black Hyundai Creta SUV on urban Delhi NCR road',
    accentHex: '#1E293B',
    highlights: [
      'Panoramic sunroof & ventilated cabin comfort',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Best-selling NCR self-drive SUV for outstation & city',
    ],
  },
  {
    id: 'maruti-brezza',
    name: 'Maruti Suzuki Brezza',
    brand: 'Maruti Suzuki',
    category: 'Compact SUV',
    rate1To4Days: 2500,
    rate5To10Days: 2200,
    rateMonthly: 45000,
    chauffeurRatePerDay: 900,
    securityDeposit: 6000,
    extraKmRate: 12,
    transmission: 'Manual / Auto',
    seats: 5,
    fuelType: 'Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    featured: true,
    image: brezzaImg,
    imageAlt: 'Dual-tone pearl white Maruti Suzuki Brezza compact SUV in Noida',
    accentHex: '#52525B',
    highlights: [
      'Refined compact SUV with cruise control & chilled AC',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'All-India permit & active FASTag ready',
    ],
  },
  {
    id: 'maruti-swift',
    name: 'Maruti Suzuki Swift',
    brand: 'Maruti Suzuki',
    category: 'Hatchback',
    rate1To4Days: 2000,
    rate5To10Days: 1800,
    rateMonthly: 40000,
    chauffeurRatePerDay: 850,
    securityDeposit: 5000,
    extraKmRate: 12,
    transmission: 'Manual / AMT',
    seats: 5,
    fuelType: 'Petrol / CNG',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    featured: true,
    image: swiftImg,
    imageAlt:
      'Fire red Maruti Suzuki Swift hatchback ready for Noida & Delhi NCR drive',
    accentHex: '#DC2626',
    highlights: [
      'Nimble mileage king for daily Noida–Delhi NCR drives',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Lowest ₹5,000 refundable security deposit tier',
    ],
  },
  {
    id: 'mahindra-xuv500',
    name: 'Mahindra XUV 500',
    brand: 'Mahindra',
    category: 'SUV & 4x4',
    rate1To4Days: 4500,
    rate5To10Days: 4000,
    rateMonthly: 70000,
    chauffeurRatePerDay: 1100,
    securityDeposit: 10000,
    extraKmRate: 12,
    transmission: 'Automatic / Manual',
    seats: 7,
    fuelType: 'Diesel',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: xuv500Img,
    imageAlt: 'Pearl white Mahindra XUV 500 7-seater SUV',
    accentHex: '#334155',
    highlights: [
      'Powerful 7-seater touring SUV with sunroof & plush ride',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Ready for Rajasthan, Uttarakhand & Punjab highway runs',
    ],
  },
  {
    id: 'maruti-ertiga',
    name: 'Maruti Suzuki Ertiga',
    brand: 'Maruti Suzuki',
    category: '7-Seater MPV',
    rate1To4Days: 3000,
    rate5To10Days: 2500,
    rateMonthly: 55000,
    chauffeurRatePerDay: 900,
    securityDeposit: 7000,
    extraKmRate: 12,
    transmission: 'Manual / Auto',
    seats: 7,
    fuelType: 'Petrol / CNG',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: ertigaImg,
    imageAlt: 'Magma grey Maruti Suzuki Ertiga 7-seater MPV',
    accentHex: '#475569',
    highlights: [
      'Value 7-seater family MPV with roof AC vents',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Fast doorstep delivery in Noida, Gaur City & Ghaziabad',
    ],
  },
  {
    id: 'mahindra-xuv300',
    name: 'Mahindra XUV 300',
    brand: 'Mahindra',
    category: 'Compact SUV',
    rate1To4Days: 2500,
    rate5To10Days: 2200,
    rateMonthly: 45000,
    chauffeurRatePerDay: 900,
    securityDeposit: 6000,
    extraKmRate: 12,
    transmission: 'Manual / AMT',
    seats: 5,
    fuelType: 'Diesel / Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: xuv300Img,
    imageAlt: 'Red Mahindra XUV 300 compact SUV',
    accentHex: '#B91C1C',
    highlights: [
      '5-star safety rated compact SUV with punchy turbo engine',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Available across Aarza Square 1, Noida & Ghaziabad',
    ],
  },
  {
    id: 'ford-ecosport',
    name: 'Ford EcoSport',
    brand: 'Ford',
    category: 'Compact SUV',
    rate1To4Days: 2500,
    rate5To10Days: 2200,
    rateMonthly: 45000,
    chauffeurRatePerDay: 900,
    securityDeposit: 6000,
    extraKmRate: 12,
    transmission: 'Manual / Auto',
    seats: 5,
    fuelType: 'Diesel / Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: ecosportImg,
    imageAlt: 'Lightning blue Ford EcoSport compact SUV',
    accentHex: '#1D4ED8',
    highlights: [
      'Solid highway stability & high ground clearance',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Ideal for weekend highway & corporate drives',
    ],
  },
  {
    id: 'hyundai-venue',
    name: 'Hyundai Venue',
    brand: 'Hyundai',
    category: 'Compact SUV',
    rate1To4Days: 2500,
    rate5To10Days: 2200,
    rateMonthly: 45000,
    chauffeurRatePerDay: 900,
    securityDeposit: 6000,
    extraKmRate: 12,
    transmission: 'Manual / DCT',
    seats: 5,
    fuelType: 'Petrol / Diesel',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: venueImg,
    imageAlt: 'Denim blue Hyundai Venue compact SUV',
    accentHex: '#2563EB',
    highlights: [
      'Easy NCR city handling with Wireless CarPlay & Android Auto',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Quick pickup from Aarza Square 1 & Gaur City',
    ],
  },
  {
    id: 'maruti-baleno',
    name: 'Maruti Suzuki Baleno',
    brand: 'Maruti Suzuki',
    category: 'Hatchback',
    rate1To4Days: 2000,
    rate5To10Days: 1800,
    rateMonthly: 40000,
    chauffeurRatePerDay: 850,
    securityDeposit: 5000,
    extraKmRate: 12,
    transmission: 'Manual / Auto',
    seats: 5,
    fuelType: 'Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: balenoImg,
    imageAlt: 'Celestial blue Maruti Suzuki Baleno 5-door hatchback',
    accentHex: '#1E40AF',
    highlights: [
      'Spacious premium hatchback with big boot & touchscreen',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Lowest ₹5,000 refundable security deposit tier',
    ],
  },
  {
    id: 'toyota-glanza',
    name: 'Toyota Glanza',
    brand: 'Toyota',
    category: 'Hatchback',
    rate1To4Days: 2000,
    rate5To10Days: 1800,
    rateMonthly: 40000,
    chauffeurRatePerDay: 850,
    securityDeposit: 5000,
    extraKmRate: 12,
    transmission: 'AMT Automatic / Manual',
    seats: 5,
    fuelType: 'Petrol',
    mileageAllowance: '250 km / day',
    selfDriveAvailable: true,
    chauffeurAvailable: true,
    image: balenoImg,
    imageAlt: 'Toyota Glanza automatic hatchback ready for Delhi NCR drive',
    accentHex: '#52525B',
    highlights: [
      'Smooth automatic city drive with 360° camera',
      '250 km/day included · Extra ₹12/km · Same-to-Same fuel',
      'Lowest ₹5,000 refundable security deposit tier',
    ],
  },
];

export const TARIFF_PLANS: TariffPlan[] = [
  {
    id: 'short-term-1-4',
    name: '1 to 4 Days Self-Drive',
    cadence: 'Short Trips & Weekends',
    priceLabel: 'Starts ₹2,000 / day',
    summary:
      'Well-maintained hatchbacks, compact SUVs, Thar, Scorpio & Innova ready with instant DL + Aadhaar verification.',
    perks: [
      'Daily Limit: 250 km/day (Extra KM: ₹12/km)',
      'Fuel Policy: Same to Same (As received)',
      'Refundable Deposit: ₹5,000 – ₹10,000 by car model',
    ],
  },
  {
    id: 'multi-day-5-10',
    name: '5 to 10 Days Saver',
    cadence: 'Outstation & Long Tours',
    priceLabel: 'Starts ₹1,800 / day',
    summary:
      'Automatic discounted per-day tariff for 5+ day bookings across Rajasthan, Himachal, Uttarakhand, or Delhi NCR.',
    perks: [
      'Save ₹200 to ₹500 per day vs standard tariff',
      '250 km/day pooled across trip · ₹12/km extra',
      '24/7 roadside assistance & All-India permit included',
    ],
  },
  {
    id: 'monthly-subscription',
    name: 'Monthly Car Plans',
    cadence: '30-Day Personal & Corporate',
    priceLabel: 'Starts ₹40,000 / month',
    summary:
      'Hassle-free monthly cars with zero EMI, zero insurance stress, and scheduled maintenance covered by Elite Carz.',
    perks: [
      'Swift / Baleno / Glanza at ₹40,000 · Creta at ₹50,000',
      'Scorpio / Thar / XUV 500 at ₹70,000 · Innova at ₹65,000',
      'Free pickup from Aarza Square 1 & NCR doorstep delivery',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Picked up my Scorpio from Aarza Square 1 near Gaur Chowk in 15 minutes. Transparent ₹4,500 tariff, Same-to-Same fuel, and full security deposit refunded on UPI right at return.',
    author: 'Ankit Chaudhary',
    area: 'Gaur City, Greater Noida West',
    vehicle: 'Mahindra Scorpio',
    tripType: 'Weekend Outstation',
  },
  {
    quote:
      'Took an Innova and Ertiga from Noida Sector 62 on the 5-to-10 day saver plan. Both cars were spotless, FASTag worked everywhere, and booking on 8743007876 was instant.',
    author: 'Neha Agarwal',
    area: 'Noida & Ghaziabad',
    vehicle: 'Innova & Ertiga',
    tripType: 'Family Event Fleet',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Where is the Elite Carz main pickup hub located?',
    answer:
      'Our primary pickup hub is at Aarza Square 1, Sector 4, Greater Noida West (near Gaur City / Gaur Chowk). You can collect your car with zero delivery fee or request doorstep delivery across NCR.',
  },
  {
    question: 'What documents are required for Self-Drive booking?',
    answer:
      'You need a valid Original Indian Driving Licence (minimum 21 years old) and your Aadhaar Card or Passport for quick KYC verification at pickup or delivery.',
  },
  {
    question: 'How does the Refundable Security Deposit work?',
    answer:
      'Depending on the car model (₹5,000 for Swift/Baleno/Glanza, ₹6,000–₹7,000 for Brezza/Venue/EcoSport/XUV300/Creta/Ertiga, ₹10,000 for Innova/Scorpio/Thar/XUV500), the refundable deposit is collected at handover and returned instantly via UPI when the car is returned.',
  },
  {
    question: 'What is the daily KM limit and extra KM charge?',
    answer:
      'Every booking includes 250 km/day. For multi-day trips, kilometres are pooled (for example, 4 days = 1,000 km total). Beyond the included limit, extra distance is billed transparently at ₹12/km.',
  },
  {
    question: 'What is your Fuel & FASTag policy?',
    answer:
      'Fuel is strictly Same-to-Same: return the vehicle with the same fuel gauge level as received at pickup. All vehicles have active FASTag; highway tolls used during your trip are settled at actuals upon return.',
  },
  {
    question: 'Do you deliver cars directly to Noida, Gaur City & Ghaziabad?',
    answer:
      'Yes! Apart from walk-in pickup at Aarza Square 1, we deliver across Gaur City (1 & 2), Noida, Greater Noida, Ghaziabad (Indirapuram, Vaishali, Raj Nagar Ext.), Delhi & IGI Airport in 15 to 45 minutes.',
  },
];
