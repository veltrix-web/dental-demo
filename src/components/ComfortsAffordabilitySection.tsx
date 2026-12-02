import {ArrowUpRight, Coffee, CreditCard, ShieldCheck, Tv, Users, Wind} from 'lucide-react';
import {AFFORDABILITY_OPTIONS, PATIENT_COMFORTS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

const COMFORT_ICONS = {
  Tv,
  Coffee,
  Wind,
};

const AFFORDABILITY_ICONS = {
  'ppo-insurance': ShieldCheck,
  'membership-plan': Users,
  carecredit: CreditCard,
};

interface ComfortsAffordabilitySectionProps {
  onInquiryTopic: (topicNote: string) => void;
  onBookPage: () => void;
}

export function ComfortsAffordabilitySection({
  onInquiryTopic,
  onBookPage,
}: ComfortsAffordabilitySectionProps) {
  const handleInquiry = (title: string) => {
    onInquiryTopic(`I would like more information about: ${title}.`);
    onBookPage();
  };

  return (
    <>
      {/* Section 8: Patient Comforts — Zendent-style modern frosted showcase banner + 3 cards */}
      <section id="comforts" className="py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Modern Zendent-inspired full-width rounded banner with white glassy frosted card */}
          <div className="relative rounded-3xl overflow-hidden border border-slate-200/80 bg-neutral-900 min-h-[380px] sm:min-h-[470px] mb-5 sm:mb-6 flex items-end lg:items-center p-3.5 sm:p-8 lg:p-10">
            <ClinicImage
              src="/src/assets/images/modern_dental_suite_1796220675809.jpg"
              alt="Modern sunlit dental suite with ceiling-mounted TV screen"
              fallbackLabel="Modern Dental Suite & Ceiling TVs"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-black/15"
            />

            <div className="relative z-10 w-full flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* Selected target card: Luminous frosted white glassmorphism */}
              <div className="backdrop-blur-2xl bg-white/55 border border-white/60 rounded-2xl sm:rounded-3xl p-5 sm:p-8 max-w-lg shadow-[0_8px_32px_rgba(15,23,42,0.14)] ring-1 ring-inset ring-white/40">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-slate-700 uppercase mb-2.5 sm:mb-3">
                  <span className="w-6 h-px bg-slate-600" aria-hidden="true" />
                  <span>Why Patients Love Us</span>
                </div>
                <h2 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-950 text-balance">
                  Thoughtful Amenities for a Calm Dental Visit
                </h2>
                <p className="mt-2 sm:mt-2.5 text-xs sm:text-sm text-slate-800 leading-relaxed font-medium">
                  Every detail in our Oak Cliff office is designed to help you relax—from our
                  beverage bar to ceiling-mounted TVs and gentle sedation.
                </p>
                <div className="mt-5 sm:mt-6">
                  <button
                    type="button"
                    onClick={onBookPage}
                    className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 pl-5 pr-3 py-2.5 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors whitespace-nowrap shadow-sm"
                  >
                    <span>Book Your Visit</span>
                    <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Right floating white glassy callout tags over the photo */}
              <div className="hidden lg:flex flex-col items-end gap-3">
                {PATIENT_COMFORTS.map((comfort) => (
                  <button
                    key={comfort.id}
                    type="button"
                    onClick={() => handleInquiry(comfort.title)}
                    className="inline-flex items-center gap-2.5 pl-4 pr-2.5 py-2 rounded-full bg-white/75 hover:bg-white/95 backdrop-blur-xl border border-white/60 text-xs font-semibold text-slate-900 shadow-sm transition-colors"
                  >
                    <span>{comfort.title}</span>
                    <span className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center text-[#0F766E]">
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3 comfort cards + Hospitality Lounge visual */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {/* Hospitality photo card with clean upward-fading blur + black shadow */}
            <div className="relative h-64 md:h-auto min-h-[240px] rounded-3xl overflow-hidden border border-slate-200/80 bg-neutral-900 group">
              <ClinicImage
                src="/src/assets/images/patient_lounge_comfort_1796220674636.jpg"
                alt="Complimentary coffee and beverage bar in calm dental clinic lounge"
                fallbackLabel="Complimentary Beverage Bar"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent"
              />
              <div
                aria-hidden="true"
                style={{
                  maskImage:
                    'linear-gradient(to top, black 42%, rgba(0,0,0,0.6) 68%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to top, black 42%, rgba(0,0,0,0.6) 68%, transparent 100%)',
                }}
                className="absolute inset-x-0 bottom-0 h-36 backdrop-blur-md bg-black/25 pointer-events-none"
              />
              <div className="relative z-10 h-full flex flex-col justify-end p-5">
                <p className="font-display text-base font-semibold text-white">
                  Warm Lounge Hospitality
                </p>
                <p className="text-xs text-neutral-200 mt-1">
                  Fresh espresso, tea & water ready when you arrive.
                </p>
              </div>
            </div>

            {PATIENT_COMFORTS.map((comfort) => {
              const Icon = COMFORT_ICONS[comfort.iconName];
              return (
                <article
                  key={comfort.id}
                  className="bg-white border border-slate-200/80 rounded-3xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-2xl bg-slate-100 text-[#0F766E] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                      {comfort.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{comfort.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 9: Affordability & Insurance */}
      <section id="insurance" className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-slate-500 uppercase mb-3">
              <span className="w-6 h-px bg-slate-400" aria-hidden="true" />
              <span>Transparent Options</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              Simple Insurance, Membership & Financing
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Quality family dental care should always feel straightforward. Choose the coverage or
              payment path that fits your household best.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {AFFORDABILITY_OPTIONS.map((option) => {
              const Icon =
                AFFORDABILITY_ICONS[option.id as keyof typeof AFFORDABILITY_ICONS];
              return (
                <article
                  key={option.id}
                  className="bg-[#F8FAFC] border border-slate-200/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-2xl bg-white border border-slate-200/80 text-[#0F766E] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-medium text-slate-500">{option.label}</span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-slate-900 mb-2">
                      {option.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{option.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleInquiry(option.title)}
                    className="mt-6 min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-[#0F766E] self-start transition-colors"
                  >
                    <span>{option.ctaText}</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
