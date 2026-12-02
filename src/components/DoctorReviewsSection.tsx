import {useState} from 'react';
import {ArrowUpRight, ChevronLeft, ChevronRight, Star} from 'lucide-react';
import {CLINIC_INFO, PLACEHOLDER_REVIEWS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface DoctorReviewsSectionProps {
  onBookPage: () => void;
}

export function DoctorReviewsSection({onBookPage}: DoctorReviewsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? PLACEHOLDER_REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === PLACEHOLDER_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Section 6: Meet Dr. Martinez (Dentora-inspired modern editorial container) */}
      <section id="doctor" className="py-12 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="relative h-72 sm:h-[420px] lg:h-full lg:min-h-[460px] rounded-2xl overflow-hidden bg-slate-100">
                <ClinicImage
                  src="/src/assets/images/dr_jayme_martinez_portrait_1796221760233.jpg"
                  alt="Dr. Jayme Martinez, DDS smiling portrait in a bright dental office"
                  fallbackLabel={CLINIC_INFO.dentist}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-white flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <div className="font-display text-sm sm:text-base font-semibold truncate">
                      {CLINIC_INFO.dentist}
                    </div>
                    <div className="text-xs text-neutral-200 truncate">
                      Oak Cliff Family Dentistry
                    </div>
                  </div>
                  <span className="text-xs font-semibold tabular-nums text-amber-300 shrink-0">
                    {CLINIC_INFO.rating} ★
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-slate-500 uppercase mb-2.5 sm:mb-3">
                <span className="w-6 h-px bg-slate-400" aria-hidden="true" />
                <span>Meet Your Dentist</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                Thoughtful, Gentle Care Tailored to Your Smile
              </h2>

              <div className="mt-4 sm:mt-5 space-y-3.5 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                <p>
                  At Kessler Park Dental, Dr. Jayme Martinez leads with patience, honesty, and
                  attention to every detail. Drawn to dentistry for its blend of science and
                  artistry, he takes time to listen carefully and explain every option clearly—so
                  whether you need a routine checkup, dental implants, or urgent emergency relief,
                  you feel completely at ease.
                </p>
                <p>
                  Located right on Fort Worth Avenue in Oak Cliff, our practice pairs conservative,
                  long-lasting care with comforting amenities like ceiling-mounted TVs, a
                  hospitality beverage bar, and gentle nitrous oxide sedation for every member of
                  your family.
                </p>
              </div>

              {/* Dentora-style clean typographic stat strip (safe on 360px phones) */}
              <div className="mt-7 pt-6 border-t border-slate-200/80 grid grid-cols-3 gap-2 sm:gap-8">
                <div>
                  <div className="font-display text-xl sm:text-4xl font-semibold text-slate-900 tabular-nums">
                    {CLINIC_INFO.rating}★
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 mt-1 tabular-nums leading-snug">
                    {CLINIC_INFO.reviewCount} reviews
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-4xl font-semibold text-slate-900 tabular-nums">
                    7am
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-snug">
                    Wed–Thu early
                  </div>
                </div>
                <div>
                  <div className="font-display text-xl sm:text-4xl font-semibold text-slate-900">
                    Same-Day
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 mt-1 leading-snug">
                    Emergency care
                  </div>
                </div>
              </div>

              <div className="mt-7 sm:mt-8">
                <button
                  type="button"
                  onClick={onBookPage}
                  className="w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 pl-5 pr-3 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Schedule with Dr. Martinez</span>
                  <span className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Patient Reviews Carousel */}
      <section id="reviews" className="py-16 sm:py-24 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="flex items-center gap-2 text-sm text-slate-600 mb-2">
                <span className="inline-flex items-center gap-1 font-semibold text-amber-600 tabular-nums">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" aria-hidden="true" />
                  {CLINIC_INFO.rating} ★
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span className="tabular-nums">{CLINIC_INFO.reviewCount} Google Reviews</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
                What Oak Cliff Families Appreciate Most
              </h2>
              <p className="mt-1.5 text-xs text-slate-500">
                Sample concept testimonials shown for layout demonstration alongside our real 4.9★
                Google rating.
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:text-slate-900 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400 hover:text-slate-900 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
            {PLACEHOLDER_REVIEWS.map((review, index) => {
              const isActive = index === activeIndex;
              return (
                <article
                  key={review.id}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer rounded-3xl p-6 sm:p-7 border transition-colors flex flex-col justify-between ${
                    isActive
                      ? 'bg-[#F8FAFC] border-slate-400'
                      : 'hidden lg:flex bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-amber-500 mb-4"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({length: review.rating}).map((_, starIdx) => (
                        <Star
                          key={starIdx}
                          className="w-4 h-4 fill-amber-500 text-amber-500"
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-900">{review.patientName}</span>
                    <span className="text-slate-500">{review.visitType}</span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 lg:hidden">
            {PLACEHOLDER_REVIEWS.map((review, index) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`View review ${index + 1}`}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeIndex ? 'w-7 bg-slate-900' : 'w-2.5 bg-slate-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
