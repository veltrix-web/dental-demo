import {useState} from 'react';
import {motion} from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  Award,
  Baby,
  CircleDot,
  ClockAlert,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Smile,
  Sparkles,
  Stethoscope,
  Sun,
  Wind,
} from 'lucide-react';
import {DENTAL_SERVICES, type DentalService, type ServiceCategory} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

const SERVICE_ICONS = {
  Sparkles,
  ShieldCheck,
  Smile,
  Layers,
  Sun,
  CircleDot,
  HeartHandshake,
  ClockAlert,
  Baby,
  Stethoscope,
  Wind,
  Activity,
  Award,
};

type FilterValue = 'Featured' | 'All' | ServiceCategory;

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('Featured');

  const filteredServices: DentalService[] = DENTAL_SERVICES.filter((service) => {
    if (filter === 'Featured') return service.featured;
    if (filter === 'All') return true;
    return service.category === filter;
  });

  const handleCardClick = (serviceTitle: string) => {
    onSelectService(serviceTitle);
  };

  return (
    <section id="services" className="py-12 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-slate-500 uppercase mb-2.5 sm:mb-3">
              <span className="w-6 h-px bg-slate-400" aria-hidden="true" />
              <span>Comprehensive Care</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              Preventive, Cosmetic & Restorative Dentistry
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              From routine family cleanings to dental implants and same-day emergency relief, every
              treatment is personalized for your comfort.
            </p>
          </div>

          {/* Horizontally swipeable single-row filter bar on mobile */}
          <div className="-mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar">
            <div
              role="tablist"
              aria-label="Filter dental services"
              className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-full border border-slate-200/80"
            >
              {(
                [
                  {value: 'Featured', label: 'Featured (8)'},
                  {value: 'All', label: 'All (13)'},
                  {value: 'Preventive', label: 'Preventive'},
                  {value: 'Cosmetic', label: 'Cosmetic'},
                  {value: 'Restorative', label: 'Restorative'},
                ] as const
              ).map((tab) => (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.value}
                  onClick={() => setFilter(tab.value)}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-full transition-all whitespace-nowrap shrink-0 ${
                    filter === tab.value
                      ? 'bg-white text-slate-900 shadow-xs font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Modern rounded-3xl photo cards with smooth upward-fading blur + black shadow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {filteredServices.map((service, index) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{opacity: 0, y: 14}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.1}}
                transition={{
                  duration: 0.38,
                  delay: Math.min(index * 0.04, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                onClick={() => handleCardClick(service.title)}
                className="group relative h-[270px] sm:h-[360px] lg:h-[390px] rounded-3xl overflow-hidden border border-slate-200/80 bg-neutral-900 cursor-pointer flex flex-col justify-between shadow-xs hover:shadow-xl transition-all duration-300"
              >
                {/* Full-card background photography */}
                <ClinicImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackLabel={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />

                {/* Smooth neutral black shadow rising from bottom */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/40 to-transparent"
                />

                {/* Graduated blur that is strong at the bottom and fades cleanly upward */}
                <div
                  aria-hidden="true"
                  style={{
                    maskImage:
                      'linear-gradient(to top, black 42%, rgba(0,0,0,0.6) 68%, transparent 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to top, black 42%, rgba(0,0,0,0.6) 68%, transparent 100%)',
                  }}
                  className="absolute inset-x-0 bottom-0 h-40 sm:h-52 backdrop-blur-md bg-black/25 pointer-events-none"
                />

                {/* Top row: minimal white icon & Zendent-style circular arrow affordance */}
                <div className="relative z-10 p-4 flex items-center justify-between">
                  <div className="w-9 h-9 rounded-full bg-white/95 backdrop-blur-sm text-slate-900 flex items-center justify-center shadow-xs">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md border border-white/25 text-white flex items-center justify-center opacity-85 group-hover:bg-white group-hover:text-slate-900 transition-colors"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Foreground text floating directly over the smooth blurred black fade */}
                <div className="relative z-10 mt-auto px-5 pb-4 sm:pb-5 pt-6">
                  <h3 className="font-display text-lg font-semibold text-white leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-neutral-200 leading-relaxed line-clamp-2">
                    {service.description}
                  </p>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCardClick(service.title);
                    }}
                    className="mt-2.5 sm:mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white/95 hover:text-[#F8B4A6] transition-colors whitespace-nowrap rounded-sm py-1"
                  >
                    <span>Request visit</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
