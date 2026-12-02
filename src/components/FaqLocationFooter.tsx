import {useState} from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ExternalLink,
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {CLINIC_INFO, FAQ_ITEMS, OFFICE_HOURS} from '../data/clinicData';
import type {ActivePage} from './Header';

interface FaqLocationFooterProps {
  showHomeSections?: boolean;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

export function FaqLocationFooter({
  showHomeSections = true,
  onNavigate,
}: FaqLocationFooterProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? '' : id));
  };

  return (
    <>
      {showHomeSections && (
        <>
          {/* Section 10: FAQ Accordion */}
          <section id="faq" className="py-16 sm:py-24">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
                <p className="text-xs font-semibold tracking-wide text-[#0F766E] mb-2">
                  Common Questions
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                  Frequently Asked Questions
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-slate-600">
                  Quick answers about cleanings, same-day emergencies, implants, and comfort options.
                </p>
              </div>

              <div className="bg-white border border-slate-200/90 rounded-3xl divide-y divide-slate-200">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        id={`faq-trigger-${item.id}`}
                        onClick={() => toggleFaq(item.id)}
                        className="w-full min-h-[56px] px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                      >
                        <span className="font-display text-base font-semibold text-slate-900">
                          {item.question}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[#0F766E]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={`faq-panel-${item.id}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${item.id}`}
                          className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed"
                        >
                          {item.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Section 11: Location & Hours */}
          <section id="location" className="py-12 sm:py-24 bg-white border-t border-slate-200/80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-stretch">
                {/* Embedded Map Frame */}
                <div className="lg:col-span-7 flex flex-col">
                  <div className="relative h-80 sm:h-[420px] lg:h-full lg:min-h-[430px] rounded-3xl overflow-hidden border border-slate-200 bg-slate-100">
                    <iframe
                      title="Map showing Kessler Park Dental at 2222 Fort Worth Ave, Dallas, TX"
                      src="https://www.openstreetmap.org/export/embed.html?bbox=-96.862%2C32.756%2C-96.846%2C32.766&layer=mapnik&marker=32.7611%2C-96.8543"
                      loading="lazy"
                      className="w-full h-full border-0"
                    />
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto bg-white/95 backdrop-blur-md border border-slate-200 rounded-2xl p-3 sm:p-3.5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <MapPin
                          className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <div className="text-xs min-w-0">
                          <div className="font-semibold text-slate-900">{CLINIC_INFO.name}</div>
                          <div className="text-slate-600 truncate">{CLINIC_INFO.fullAddress}</div>
                        </div>
                      </div>
                      <a
                        href={CLINIC_INFO.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline whitespace-nowrap shrink-0 pl-6 sm:pl-0"
                      >
                        <span>Directions</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Address & Hours Table */}
                <div className="lg:col-span-5 bg-[#F8FAFC] border border-slate-200 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold tracking-wide text-[#0F766E] mb-2">
                      Visit Our Office
                    </p>
                    <h2 className="font-display text-2xl font-semibold tracking-tight text-slate-900">
                      Location & Office Hours
                    </h2>

                    <div className="mt-5 space-y-2 text-sm text-slate-600">
                      <p className="font-semibold text-slate-900">{CLINIC_INFO.addressLine1}</p>
                      <p>{CLINIC_INFO.addressLine2}</p>
                      <p className="pt-1">
                        <a
                          href={CLINIC_INFO.phoneHref}
                          className="inline-flex items-center gap-2 font-semibold text-[#0F766E] hover:underline tabular-nums"
                        >
                          <Phone className="w-4 h-4" aria-hidden="true" />
                          <span>{CLINIC_INFO.phoneDisplay}</span>
                        </a>
                      </p>
                    </div>

                    <div className="mt-7 pt-6 border-t border-slate-200">
                      <h3 className="font-display text-sm font-semibold text-slate-900 mb-3">
                        Weekly Schedule
                      </h3>
                      <table className="w-full text-sm">
                        <tbody className="divide-y divide-slate-200/70">
                          {OFFICE_HOURS.map((row) => (
                            <tr key={row.days}>
                              <td className="py-2.5 text-slate-600">{row.days}</td>
                              <td
                                className={`py-2.5 text-right font-medium tabular-nums ${
                                  row.open ? 'text-slate-900' : 'text-slate-400'
                                }`}
                              >
                                {row.hours}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-slate-500">
                      Same-day emergency visits reserved daily
                    </span>
                    <button
                      type="button"
                      onClick={() => onNavigate('appointment')}
                      className="px-4 py-2.5 text-xs font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors whitespace-nowrap"
                    >
                      Book Online
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Section 12: Elevated Architectural Footer with Social Media Links */}
      <footer className="bg-neutral-950 text-neutral-300 pt-16 pb-24 sm:pb-12 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Pre-Footer Conversion Strip */}
          <div className="pb-12 mb-12 border-b border-neutral-800/90 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                {CLINIC_INFO.neighborhood}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white tracking-tight text-balance">
                Ready for calm, gentle dental care?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('appointment')}
                className="min-h-[46px] inline-flex items-center gap-2 pl-5 pr-3 py-2.5 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors whitespace-nowrap"
              >
                <span>Start 3-Step Appointment</span>
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
              </button>
              <a
                href={CLINIC_INFO.phoneHref}
                className="min-h-[46px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 rounded-full transition-colors whitespace-nowrap tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#5EEAD4]" aria-hidden="true" />
                <span>{CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-neutral-800/90">
            <div className="lg:col-span-4 space-y-4">
              <div className="flex items-center gap-2.5">
                <img
                  src="/assets/aistudio/image_fc414db9.png"
                  alt="Kessler Park Dental logo"
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
                <span className="font-display text-lg font-bold text-white">
                  {CLINIC_INFO.name}
                </span>
              </div>
              <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
                Gentle, modern dental care for the whole family in Oak Cliff, led by{' '}
                {CLINIC_INFO.dentist}. Rated {CLINIC_INFO.rating} stars from{' '}
                {CLINIC_INFO.reviewCount} Google reviews.
              </p>

              {/* Social Media Links */}
              <div className="pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-3">
                  Connect With Us
                </div>
                <div className="flex items-center gap-2.5">
                  <a
                    href="https://www.instagram.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kessler Park Dental on Instagram"
                    className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 flex items-center justify-center transition-colors"
                  >
                    <Instagram className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kessler Park Dental on Facebook"
                    className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 flex items-center justify-center transition-colors"
                  >
                    <Facebook className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kessler Park Dental on LinkedIn"
                    className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white hover:border-neutral-600 flex items-center justify-center transition-colors"
                  >
                    <Linkedin className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href={CLINIC_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Kessler Park Dental Google Reviews and Map"
                    className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 text-amber-400 hover:text-amber-300 hover:border-neutral-600 flex items-center justify-center transition-colors"
                  >
                    <Star className="w-4 h-4 fill-amber-400" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">
                Clinic Address
              </h3>
              <ul className="space-y-2 text-sm text-neutral-300">
                <li>{CLINIC_INFO.addressLine1}</li>
                <li>{CLINIC_INFO.addressLine2}</li>
                <li className="pt-1">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="text-white hover:text-[#5EEAD4] font-semibold transition-colors tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={CLINIC_INFO.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors pt-1"
                  >
                    <span>Get Directions</span>
                    <ExternalLink className="w-3 h-3" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">
                Office Hours
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-400 tabular-nums">
                <li className="flex justify-between max-w-[230px]">
                  <span>Mon – Tue</span>
                  <span className="text-neutral-200">9:00 AM – 5:00 PM</span>
                </li>
                <li className="flex justify-between max-w-[230px]">
                  <span>Wed – Thu</span>
                  <span className="text-neutral-200">7:00 AM – 3:00 PM</span>
                </li>
                <li className="flex justify-between max-w-[230px]">
                  <span>Friday</span>
                  <span className="text-neutral-200">9:00 AM – 2:00 PM</span>
                </li>
                <li className="flex justify-between max-w-[230px]">
                  <span>Sat – Sun</span>
                  <span className="text-neutral-500">Closed</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-4">
                Navigation
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'top')}
                    className="hover:text-white transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('appointment')}
                    className="hover:text-white transition-colors"
                  >
                    Book Appointment
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'services')}
                    className="hover:text-white transition-colors"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'doctor')}
                    className="hover:text-white transition-colors"
                  >
                    Dr. Martinez
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('home', 'faq')}
                    className="hover:text-white transition-colors"
                  >
                    FAQ
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
            <p>© {new Date().getFullYear()} Kessler Park Dental · Oak Cliff, Dallas, TX</p>
            <p className="text-neutral-300 font-medium">Website redesign concept by Mithun</p>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Bottom CTA Bar (height 56px, mobile-first 44px+ targets) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 backdrop-blur-md border-t border-slate-200 px-4 flex items-center justify-between gap-3">
        <a
          href={CLINIC_INFO.phoneHref}
          className="flex-1 h-11 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-slate-900 border border-slate-300 rounded-full whitespace-nowrap tabular-nums"
        >
          <Phone className="w-3.5 h-3.5 text-[#0F766E]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          onClick={() => onNavigate('appointment')}
          className="flex-[1.5] h-11 inline-flex items-center justify-center text-xs font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full whitespace-nowrap shadow-xs"
        >
          Book Appointment
        </button>
      </div>
    </>
  );
}
