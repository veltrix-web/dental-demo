/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useState} from 'react';
import {MotionConfig} from 'motion/react';
import {ArrowUpRight, CalendarCheck, Phone} from 'lucide-react';
import {Header, type ActivePage} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ServicesSection} from './components/ServicesSection';
import {DoctorReviewsSection} from './components/DoctorReviewsSection';
import {ComfortsAffordabilitySection} from './components/ComfortsAffordabilitySection';
import {FaqLocationFooter} from './components/FaqLocationFooter';
import {AppointmentPage} from './components/AppointmentPage';
import {CLINIC_INFO, DENTAL_SERVICES} from './data/clinicData';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>(() =>
    window.location.hash === '#/appointment' ? 'appointment' : 'home'
  );
  const [selectedService, setSelectedService] = useState(DENTAL_SERVICES[0].title);
  const [selectedTopicNote, setSelectedTopicNote] = useState('');

  useEffect(() => {
    const onHashChange = () => {
      if (window.location.hash === '#/appointment') {
        setActivePage('appointment');
      } else if (window.location.hash === '#/home' || window.location.hash === '') {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: ActivePage, sectionId?: string) => {
    setActivePage(page);
    if (page === 'appointment') {
      window.history.pushState(null, '', '#/appointment');
      window.scrollTo({top: 0, behavior: 'smooth'});
    } else {
      window.history.pushState(null, '', '#/home');
      if (sectionId) {
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({behavior: 'smooth'});
          } else {
            window.scrollTo({top: 0, behavior: 'smooth'});
          }
        }, 40);
      } else {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    }
  };

  const openAppointmentWithService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    navigateTo('appointment');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F5F7F9] text-slate-900">
        <Header activePage={activePage} onNavigate={navigateTo} />

        <main className="flex-1">
          {activePage === 'appointment' ? (
            <AppointmentPage
              initialService={selectedService}
              initialNote={selectedTopicNote}
              onBackHome={() => navigateTo('home')}
            />
          ) : (
            <>
              <HeroSection onBookPage={() => navigateTo('appointment')} />
              <ServicesSection onSelectService={openAppointmentWithService} />

              {/* Compact Home-page Section 5 launch band linking straight into the 3-step Appointment Page */}
              <section id="book" className="py-10 sm:py-14">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-xs">
                    <div className="max-w-2xl">
                      <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#0F766E] mb-2.5">
                        <CalendarCheck className="w-4 h-4" aria-hidden="true" />
                        <span>3-Step Online Booking & Patient Intake</span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 text-balance">
                        Ready to Schedule Your Visit in Oak Cliff?
                      </h2>
                      <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                        Choose your service, share your comfort preferences and insurance details,
                        and confirm in three quick steps—or call us for same-day emergency relief.
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto shrink-0">
                      <select
                        aria-label="Quick select service before booking"
                        value={selectedService}
                        onChange={(e) => setSelectedService(e.target.value)}
                        className="w-full sm:w-auto min-w-0 min-h-[48px] px-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-full text-slate-900 focus:border-[#0F766E] focus:outline-none"
                      >
                        {DENTAL_SERVICES.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => navigateTo('appointment')}
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 pl-6 pr-3.5 py-3 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors whitespace-nowrap shadow-xs"
                      >
                        <span>Start 3-Step Booking</span>
                        <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </button>

                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 border border-slate-300 hover:border-slate-400 rounded-full transition-colors whitespace-nowrap tabular-nums"
                      >
                        <Phone className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                        <span>{CLINIC_INFO.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </section>

              <DoctorReviewsSection onBookPage={() => navigateTo('appointment')} />
              <ComfortsAffordabilitySection
                onInquiryTopic={(topicNote) => {
                  setSelectedTopicNote(topicNote);
                }}
                onBookPage={() => navigateTo('appointment')}
              />
            </>
          )}
          <FaqLocationFooter
            showHomeSections={activePage === 'home'}
            onNavigate={navigateTo}
          />
        </main>
      </div>
    </MotionConfig>
  );
}
