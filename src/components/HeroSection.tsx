import {motion} from 'motion/react';
import {
  ArrowUpRight,
  ClockAlert,
  Phone,
  ShieldCheck,
  Star,
  Sun,
  Wind,
} from 'lucide-react';
import {CLINIC_INFO, TRUST_HIGHLIGHTS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

const TRUST_ICONS = {
  ClockAlert,
  ShieldCheck,
  Wind,
  Sun,
};

const QUICK_SERVICES = [
  'Checkups & Cleanings',
  'Invisalign',
  'Dental Implants',
  'Emergency Care',
];

interface HeroSectionProps {
  onBookPage: () => void;
}

export function HeroSection({onBookPage}: HeroSectionProps) {
  return (
    <section id="top" className="pt-2 sm:pt-4 pb-8 sm:pb-12">
      {/* Ultra-wide modern architectural rounded hero canvas */}
      <div className="max-w-[1440px] mx-auto px-2 sm:px-4 lg:px-6">
        <div className="relative w-full rounded-[22px] sm:rounded-[32px] bg-neutral-950 min-h-[500px] sm:min-h-[620px] lg:min-h-[700px] flex flex-col justify-between overflow-hidden shadow-sm">
          {/* Full-bleed background photograph */}
          <ClinicImage
            src="/src/assets/images/hero_editorial_smile_1796221149736.jpg"
            alt="Gentle dentist consulting with a smiling patient in a bright modern dental suite"
            loading="eager"
            fallbackLabel="Kessler Park Dental · Oak Cliff"
            className="absolute inset-0 w-full h-full object-cover object-[76%_center] sm:object-center"
          />

          {/* Clean neutral black/charcoal scrims for contrast without green tint */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-neutral-950/92 via-neutral-950/65 to-neutral-950/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-neutral-950/88 via-transparent to-neutral-950/25"
          />

          {/* Foreground hero copy */}
          <div className="relative z-10 flex-1 w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-14 flex flex-col justify-center pt-10 pb-6 sm:py-16">
            <motion.div
              initial={{opacity: 0, y: 16}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, ease: [0.16, 1, 0.3, 1]}}
              className="max-w-2xl"
            >
              {/* Clean unboxed editorial kicker */}
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-white/85 mb-3.5 sm:mb-4">
                <span className="font-medium text-white">{CLINIC_INFO.neighborhood}</span>
                <span aria-hidden="true" className="text-white/40">
                  ·
                </span>
                <span className="inline-flex items-center gap-1 text-amber-400 font-semibold tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
                  {CLINIC_INFO.rating} ★
                </span>
                <span className="text-white/85 tabular-nums">
                  ({CLINIC_INFO.reviewCount} reviews)
                </span>
              </div>

              <h1 className="font-display text-[1.95rem] sm:text-[clamp(2.5rem,4.5vw,3.9rem)] font-semibold tracking-tight leading-[1.12] text-white text-balance mb-4 sm:mb-5">
                Gentle, Modern Dental Care for the Whole Family in Oak Cliff
              </h1>

              <p className="text-sm sm:text-lg text-neutral-200 leading-relaxed max-w-xl mb-6 sm:mb-8">
                Thoughtful preventive, cosmetic, and restorative care led by{' '}
                <span className="font-medium text-white">{CLINIC_INFO.dentist}</span>. Same-day
                appointments are reserved daily for dental emergencies.
              </p>

              {/* Modern pill CTA pair inspired by Zendent / Dentora */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onBookPage}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2.5 pl-6 pr-3.5 py-3 text-sm sm:text-base font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors shadow-md whitespace-nowrap"
                >
                  <span>Book Appointment</span>
                  <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 text-sm sm:text-base font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 rounded-full transition-colors whitespace-nowrap tabular-nums"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Modern Dentora-style bottom overlay row */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-10 lg:px-14 pb-5 sm:pb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="backdrop-blur-md bg-white/12 border border-white/20 rounded-2xl px-4 py-3 text-white w-full sm:w-auto sm:max-w-sm">
              <div className="flex items-center justify-between gap-3 text-[11px] sm:text-xs text-white/80 mb-1">
                <span className="truncate">2222 Fort Worth Ave, Ste 110</span>
                <span className="tabular-nums font-medium text-white shrink-0">Wed–Thu 7am</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-white">
                <span className="inline-flex items-center gap-1 text-amber-400 font-semibold tabular-nums shrink-0">
                  <Star className="w-3.5 h-3.5 fill-amber-400" aria-hidden="true" />
                  {CLINIC_INFO.rating}
                </span>
                <span className="text-white/90 tabular-nums truncate">
                  Trusted by {CLINIC_INFO.reviewCount}+ Oak Cliff patients
                </span>
              </div>
            </div>

            <div className="hidden sm:flex flex-wrap items-center gap-2 max-w-md justify-end">
              {QUICK_SERVICES.map((label) => (
                <a
                  key={label}
                  href="#services"
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium text-white/90 bg-black/40 hover:bg-black/60 backdrop-blur-md border border-white/20 transition-colors whitespace-nowrap"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dentora-inspired Clean Architectural Trust Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          aria-label="Clinic highlights"
          className="mt-5 sm:mt-8 bg-white border border-slate-200/80 rounded-2xl sm:rounded-3xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/70"
        >
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = TRUST_ICONS[item.iconName];
            return (
              <div key={item.title} className="p-5 sm:p-6 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-2xl bg-slate-100 text-[#0F766E] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <div className="text-[11px] font-medium text-slate-400 tabular-nums mb-0.5">
                    0{idx + 1}.
                  </div>
                  <h2 className="font-display text-sm font-semibold text-slate-900 leading-snug">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
