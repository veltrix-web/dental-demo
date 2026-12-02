import {useState} from 'react';
import {ArrowUpRight, Menu, Phone, X} from 'lucide-react';
import {CLINIC_INFO} from '../data/clinicData';

export type ActivePage = 'home' | 'appointment';

interface HeaderProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage, sectionId?: string) => void;
}

interface NavItem {
  id: 'home' | 'services' | 'doctor' | 'comforts' | 'faq';
  label: string;
  page?: ActivePage;
  disabled?: boolean;
}

const NAV_LINKS: NavItem[] = [
  {id: 'home', label: 'Home', page: 'home', disabled: false},
  {id: 'services', label: 'Services', disabled: true},
  {id: 'doctor', label: 'Dr. Martinez', disabled: true},
  {id: 'comforts', label: 'Comforts', disabled: true},
  {id: 'faq', label: 'FAQ', disabled: true},
];

export function Header({activePage, onNavigate}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePageSelect = (page: ActivePage, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-xl border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-14 sm:h-18 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand mark + single-line wordmark */}
        <button
          type="button"
          onClick={() => handlePageSelect('home')}
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0 group text-left focus-visible:rounded-md"
        >
          <img
            src="/assets/aistudio/image_fc414db9.png"
            alt="Kessler Park Dental logo"
            className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-display text-[15px] sm:text-lg font-bold tracking-tight text-slate-900 group-hover:text-[#0F766E] transition-colors whitespace-nowrap">
            {CLINIC_INFO.name}
          </span>
        </button>

        {/* Zone 2: Clean typographic nav links (Home active, others disabled; Appointment removed as CTA button handles it) */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((link) => {
            if (link.disabled) {
              return (
                <button
                  key={link.id}
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="text-slate-400 cursor-not-allowed select-none whitespace-nowrap shrink-0 py-1.5"
                >
                  {link.label}
                </button>
              );
            }

            const isCurrent = activePage === link.page;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handlePageSelect(link.page!)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`relative whitespace-nowrap shrink-0 py-1.5 transition-colors ${
                  isCurrent
                    ? 'text-[#0F766E] font-semibold'
                    : 'text-slate-700 hover:text-slate-950'
                }`}
              >
                {link.label}
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#0F766E] rounded-full"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Click-to-call + Book Appointment CTA */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 px-2 sm:px-2.5 py-2 rounded-full transition-colors whitespace-nowrap shrink-0 tabular-nums"
            aria-label={`Call Kessler Park Dental at ${CLINIC_INFO.phoneDisplay}`}
          >
            <Phone className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{CLINIC_INFO.phoneDisplay}</span>
            <span className="sm:hidden">Call</span>
          </a>

          <button
            type="button"
            onClick={() => handlePageSelect('appointment')}
            className={`hidden sm:inline-flex items-center justify-center gap-1.5 pl-4 pr-3 py-2 text-xs sm:text-sm font-semibold rounded-full transition-colors whitespace-nowrap shrink-0 shadow-xs ${
              activePage === 'appointment'
                ? 'bg-slate-900 text-white'
                : 'text-white bg-[#C84A32] hover:bg-[#B23E28]'
            }`}
          >
            <span>Book Appointment</span>
            <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-slate-700 hover:bg-slate-100 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
        >
          {NAV_LINKS.map((link) => {
            if (link.disabled) {
              return (
                <button
                  key={link.id}
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-400 cursor-not-allowed select-none"
                >
                  {link.label}
                </button>
              );
            }

            const isCurrent = activePage === link.page;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handlePageSelect(link.page!)}
                aria-current={isCurrent ? 'page' : undefined}
                className={`w-full text-left px-3.5 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isCurrent
                    ? 'bg-slate-100 text-[#0F766E] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-3">
            <a
              href={CLINIC_INFO.phoneHref}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-semibold text-slate-800 px-3 py-2 tabular-nums"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => handlePageSelect('appointment')}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#C84A32] rounded-full"
            >
              Book Appointment
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
