import {useMemo, useState} from 'react';
import {motion} from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  Users,
} from 'lucide-react';
import {CLINIC_INFO, DENTAL_SERVICES, OFFICE_HOURS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface AppointmentPageProps {
  initialService: string;
  initialNote?: string;
  onBackHome: () => void;
}

type StepNumber = 1 | 2 | 3;

interface Step2Errors {
  name?: string;
  phone?: string;
  email?: string;
  dob?: string;
}

const TIME_SLOTS = [
  {id: '7am', time: '7:00 AM', window: 'Early Morning (Wed/Thu)'},
  {id: '9am', time: '9:30 AM', window: 'Morning'},
  {id: '11am', time: '11:30 AM', window: 'Midday'},
  {id: '1pm', time: '1:30 PM', window: 'Early Afternoon'},
  {id: '3pm', time: '3:30 PM', window: 'Afternoon (Mon/Tue)'},
  {id: 'urgent', time: 'Same-Day', window: 'Dental Emergency'},
];

const COVERAGE_CARDS = [
  {
    id: 'ppo',
    title: 'In-Network PPO Insurance',
    sub: 'We verify & file claims for you',
    icon: ShieldCheck,
  },
  {
    id: 'membership',
    title: 'In-House Membership Plan',
    sub: 'Great for uninsured families',
    icon: Users,
  },
  {
    id: 'carecredit',
    title: 'CareCredit Financing',
    sub: 'Flexible monthly payments',
    icon: CreditCard,
  },
  {
    id: 'selfpay',
    title: 'Self-Pay / Unsure',
    sub: 'Clear upfront fee estimate',
    icon: Sparkles,
  },
];

const COMFORT_OPTIONS = [
  'Ceiling-Mounted TV',
  'Complimentary Beverage Bar',
  'Nitrous Oxide Sedation',
  'Extra Time & Gentle Pace',
];

export function AppointmentPage({
  initialService,
  initialNote = '',
  onBackHome,
}: AppointmentPageProps) {
  const [step, setStep] = useState<StepNumber>(1);
  const [serviceFilter, setServiceFilter] = useState<'All' | 'Preventive' | 'Cosmetic' | 'Restorative'>('All');

  // Step 1 state
  const [patientType, setPatientType] = useState<'New Patient' | 'Returning Patient'>(
    'New Patient'
  );
  const [selectedService, setSelectedService] = useState(
    initialService || DENTAL_SERVICES[0].title
  );

  // Generate next 5 business days as quick tap pills
  const upcomingDays = useMemo(() => {
    const days: {iso: string; weekday: string; label: string}[] = [];
    const cursor = new Date();
    while (days.length < 5) {
      cursor.setDate(cursor.getDate() + 1);
      const dayOfWeek = cursor.getDay();
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        days.push({
          iso: cursor.toISOString().split('T')[0],
          weekday: cursor.toLocaleDateString('en-US', {weekday: 'short'}),
          label: cursor.toLocaleDateString('en-US', {month: 'short', day: 'numeric'}),
        });
      }
    }
    return days;
  }, []);

  const [preferredDate, setPreferredDate] = useState(upcomingDays[0]?.iso || '');
  const [preferredTime, setPreferredTime] = useState('9:30 AM · Morning');

  // Step 2 state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [insuranceType, setInsuranceType] = useState('In-Network PPO Insurance');
  const [insuranceCarrier, setInsuranceCarrier] = useState('');
  const [comfortPrefs, setComfortPrefs] = useState<string[]>(['Ceiling-Mounted TV']);
  const [notes, setNotes] = useState(initialNote);
  const [errors, setErrors] = useState<Step2Errors>({});

  // Step 3 confirmation state
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [bookingRef] = useState(() => `KPD-${Math.floor(100000 + Math.random() * 900000)}`);

  const visibleServices = DENTAL_SERVICES.filter((item) =>
    serviceFilter === 'All' ? true : item.category === serviceFilter
  );

  const selectedServiceObj =
    DENTAL_SERVICES.find((s) => s.title === selectedService) || DENTAL_SERVICES[0];

  const toggleComfort = (item: string) => {
    setComfortPrefs((prev) =>
      prev.includes(item) ? prev.filter((val) => val !== item) : [...prev, item]
    );
  };

  const validateStep2 = (): boolean => {
    const nextErrors: Step2Errors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (phone.replace(/\D/g, '').length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!dob.trim()) {
      nextErrors.dob = 'Please enter your date of birth.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextFromStep1 = () => {
    setStep(2);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleNextFromStep2 = () => {
    if (!validateStep2()) return;
    setStep(3);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleConfirm = () => {
    setIsConfirmed(true);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleBookAnother = () => {
    setIsConfirmed(false);
    setStep(1);
    setErrors({});
    setNotes('');
  };

  const stepsMeta = [
    {num: 1 as const, title: 'Service & Time', mobileTitle: '1. Service'},
    {num: 2 as const, title: 'Patient Intake', mobileTitle: '2. Intake'},
    {num: 3 as const, title: 'Review & Confirm', mobileTitle: '3. Confirm'},
  ];

  return (
    <section
      aria-label="3-Step Appointment Booking and Patient Intake"
      className="py-6 sm:py-10 lg:py-14 pb-24 sm:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Action Bar */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 hover:text-slate-950 bg-white border border-slate-200/90 px-4 py-2 rounded-full transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Home</span>
          </button>

          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F766E] hover:underline tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Same-day urgent? Call {CLINIC_INFO.phoneDisplay}</span>
            <span className="sm:hidden">{CLINIC_INFO.phoneDisplay}</span>
          </a>
        </div>

        {/* Modern Editorial Header Banner with Dr. Martinez Avatar & 3-Step Track */}
        <div className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 mb-6 sm:mb-8 shadow-2xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border border-slate-200 shrink-0">
                <ClinicImage
                  src="/src/assets/images/dr_jayme_martinez_portrait_1796221760233.jpg"
                  alt={CLINIC_INFO.dentist}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-1">
                  <span className="font-semibold text-[#0F766E]">{CLINIC_INFO.neighborhood}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-amber-600 font-semibold tabular-nums">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                    {CLINIC_INFO.rating} ({CLINIC_INFO.reviewCount} reviews)
                  </span>
                </div>
                <h1 className="font-display text-xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  Book Your Visit with {CLINIC_INFO.dentist}
                </h1>
              </div>
            </div>

            {/* Clean 3-Step Progress Stepper */}
            <div
              aria-label="Appointment booking steps"
              className="grid grid-cols-3 gap-2 sm:gap-3 lg:min-w-[430px]"
            >
              {stepsMeta.map((item) => {
                const isDone = isConfirmed || step > item.num;
                const isCurrent = !isConfirmed && step === item.num;
                return (
                  <button
                    key={item.num}
                    type="button"
                    disabled={isConfirmed || item.num > step}
                    onClick={() => {
                      if (!isConfirmed && item.num < step) setStep(item.num);
                    }}
                    className={`flex items-center gap-2 sm:gap-2.5 px-3 py-2.5 rounded-2xl border text-left transition-all ${
                      isCurrent
                        ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                        : isDone
                          ? 'bg-[#0F766E]/10 border-[#0F766E]/30 text-slate-900 hover:bg-[#0F766E]/15'
                          : 'bg-slate-50 border-slate-200/80 text-slate-400 cursor-default'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 tabular-nums ${
                        isCurrent
                          ? 'bg-white text-slate-900'
                          : isDone
                            ? 'bg-[#0F766E] text-white'
                            : 'bg-slate-200 text-slate-500'
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : item.num}
                    </span>
                    <span className="font-display text-xs font-semibold truncate">
                      <span className="hidden sm:inline">{item.title}</span>
                      <span className="sm:hidden">{item.mobileTitle}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Interactive 3-Step Studio */}
          <div className="lg:col-span-8">
            <motion.div
              key={isConfirmed ? 'confirmed' : `step-${step}`}
              initial={{opacity: 0, y: 10}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
              className="bg-white border border-slate-200/90 rounded-3xl p-5 sm:p-8 lg:p-10 shadow-2xs"
            >
              {isConfirmed ? (
                <div role="status" aria-live="polite" className="py-2 space-y-6">
                  <div className="inline-flex items-center gap-2 text-[#0F766E] font-semibold text-sm">
                    <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                    <span>Appointment Request Received · Ref #{bookingRef}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 text-balance">
                    We look forward to seeing you, {name}.
                  </h2>

                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    Our Oak Cliff front desk team will reach out shortly at{' '}
                    <span className="font-semibold text-slate-900 tabular-nums">{phone}</span> to
                    confirm your <span className="font-semibold text-slate-900">{selectedService}</span>{' '}
                    visit and verify any benefits ahead of arrival.
                  </p>

                  <div className="bg-[#F5F7F9] border border-slate-200/80 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-xs text-slate-500">Service Requested</div>
                      <div className="font-semibold text-slate-900 mt-0.5">{selectedService}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Requested Date & Time</div>
                      <div className="font-semibold text-slate-900 mt-0.5 tabular-nums">
                        {preferredDate} · {preferredTime}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Patient Type</div>
                      <div className="font-semibold text-slate-900 mt-0.5">{patientType}</div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-500">Coverage / Payment</div>
                      <div className="font-semibold text-slate-900 mt-0.5">{insuranceType}</div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      onClick={onBackHome}
                      className="min-h-[46px] px-6 py-3 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors"
                    >
                      Return to Home
                    </button>
                    <button
                      type="button"
                      onClick={handleBookAnother}
                      className="min-h-[46px] px-6 py-3 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors"
                    >
                      Schedule Another Visit
                    </button>
                  </div>
                </div>
              ) : step === 1 ? (
                <div className="space-y-7">
                  {/* Visit Status */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                    <div>
                      <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                        1. Choose Your Treatment & Schedule
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                        Select your visit status, service, and preferred arrival window.
                      </p>
                    </div>

                    <div className="inline-flex p-1 bg-slate-100 rounded-full self-start">
                      {(['New Patient', 'Returning Patient'] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setPatientType(status)}
                          className={`px-4 py-2 text-xs font-semibold rounded-full transition-all whitespace-nowrap ${
                            patientType === status
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Visual Service Selector */}
                  <div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Select Dental Service
                      </span>
                      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                        {(['All', 'Preventive', 'Cosmetic', 'Restorative'] as const).map((cat) => (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => setServiceFilter(cat)}
                            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                              serviceFilter === cat
                                ? 'bg-slate-900 text-white'
                                : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-[320px] overflow-y-auto pr-1">
                      {visibleServices.map((item) => {
                        const isSelected = selectedService === item.title;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedService(item.title)}
                            className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition-all ${
                              isSelected
                                ? 'bg-[#0F766E]/8 border-[#0F766E] ring-1 ring-[#0F766E]/30'
                                : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                              <ClinicImage
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="font-display text-sm font-semibold text-slate-900 truncate">
                                {item.title}
                              </div>
                              <div className="text-[11px] text-slate-500 truncate">
                                {item.category}
                              </div>
                            </div>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                isSelected
                                  ? 'bg-[#0F766E] text-white'
                                  : 'border border-slate-300'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Quick Date Chips + Custom Date */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Preferred Date
                      </span>
                      <span className="text-xs text-slate-500 tabular-nums">
                        Selected: <strong className="text-slate-800">{preferredDate}</strong>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
                      {upcomingDays.map((day) => {
                        const active = preferredDate === day.iso;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => setPreferredDate(day.iso)}
                            className={`min-w-[82px] px-3.5 py-2.5 rounded-2xl border text-center shrink-0 transition-colors ${
                              active
                                ? 'bg-slate-900 border-slate-900 text-white'
                                : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <div
                              className={`text-[11px] ${
                                active ? 'text-slate-300' : 'text-slate-500'
                              }`}
                            >
                              {day.weekday}
                            </div>
                            <div className="font-display text-xs font-semibold mt-0.5 tabular-nums">
                              {day.label}
                            </div>
                          </button>
                        );
                      })}
                      <div className="shrink-0">
                        <label htmlFor="step1-custom-date" className="sr-only">
                          Pick another date
                        </label>
                        <input
                          id="step1-custom-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="h-[54px] px-3 text-xs font-medium bg-white border border-slate-200 rounded-2xl text-slate-800 focus:border-[#0F766E] focus:outline-none tabular-nums"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Tactile Time Window Grid */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                      Preferred Time Window
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {TIME_SLOTS.map((slot) => {
                        const valueStr = `${slot.time} · ${slot.window}`;
                        const active = preferredTime === valueStr;
                        return (
                          <button
                            key={slot.id}
                            type="button"
                            onClick={() => setPreferredTime(valueStr)}
                            className={`p-3 rounded-2xl border text-left transition-colors ${
                              active
                                ? 'bg-[#0F766E]/10 border-[#0F766E] text-[#0F766E]'
                                : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                            }`}
                          >
                            <div className="font-display text-sm font-semibold tabular-nums">
                              {slot.time}
                            </div>
                            <div className="text-[11px] text-slate-500 mt-0.5 truncate">
                              {slot.window}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex justify-end">
                    <button
                      type="button"
                      onClick={handleNextFromStep1}
                      className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 pl-6 pr-4 py-3 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors shadow-xs"
                    >
                      <span>Continue to Patient Intake</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : step === 2 ? (
                <div className="space-y-6">
                  <div className="pb-5 border-b border-slate-100">
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                      2. Patient Details & Comfort Preferences
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Skip waiting-room paperwork by completing your basic intake online.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="step2-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Full Legal Name *
                      </label>
                      <input
                        id="step2-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        aria-invalid={Boolean(errors.name)}
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0F766E] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="step2-dob"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Date of Birth *
                      </label>
                      <input
                        id="step2-dob"
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        aria-invalid={Boolean(errors.dob)}
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:bg-white focus:border-[#0F766E] focus:outline-none tabular-nums"
                      />
                      {errors.dob && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.dob}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="step2-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Mobile Phone *
                      </label>
                      <input
                        id="step2-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(214) 555-0192"
                        aria-invalid={Boolean(errors.phone)}
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0F766E] focus:outline-none tabular-nums"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="step2-email"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="step2-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className="w-full min-h-[46px] px-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0F766E] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Tactile Coverage / Payment Cards */}
                  <div className="pt-2 border-t border-slate-100 space-y-3">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Insurance or Payment Method
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {COVERAGE_CARDS.map((card) => {
                        const Icon = card.icon;
                        const active = insuranceType === card.title;
                        return (
                          <button
                            key={card.id}
                            type="button"
                            onClick={() => setInsuranceType(card.title)}
                            className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-colors ${
                              active
                                ? 'bg-[#0F766E]/10 border-[#0F766E]'
                                : 'bg-white border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <Icon
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                active ? 'text-[#0F766E]' : 'text-slate-500'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <div className="text-xs font-semibold text-slate-900">
                                {card.title}
                              </div>
                              <div className="text-[11px] text-slate-500 mt-0.5">{card.sub}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>

                    {insuranceType === 'In-Network PPO Insurance' && (
                      <div>
                        <label
                          htmlFor="step2-carrier"
                          className="block text-xs font-semibold text-slate-700 mb-1.5"
                        >
                          PPO Insurance Carrier Name (Optional)
                        </label>
                        <input
                          id="step2-carrier"
                          type="text"
                          value={insuranceCarrier}
                          onChange={(e) => setInsuranceCarrier(e.target.value)}
                          placeholder="e.g. Delta Dental, Cigna, MetLife, BlueCross..."
                          className="w-full min-h-[44px] px-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0F766E] focus:outline-none"
                        />
                      </div>
                    )}
                  </div>

                  {/* Comfort Preferences */}
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2.5">
                      In-Suite Comforts (Optional)
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {COMFORT_OPTIONS.map((pref) => {
                        const active = comfortPrefs.includes(pref);
                        return (
                          <button
                            key={pref}
                            type="button"
                            onClick={() => toggleComfort(pref)}
                            aria-pressed={active}
                            className={`min-h-[38px] px-3.5 py-1.5 text-xs font-medium rounded-full border transition-colors ${
                              active
                                ? 'bg-slate-900 border-slate-900 text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                          >
                            {pref}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Notes */}
                  <div>
                    <label
                      htmlFor="step2-notes"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Allergies, Medications, or Notes for Dr. Martinez (Optional)
                    </label>
                    <textarea
                      id="step2-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Share any tooth sensitivity, dental anxiety, or specific questions..."
                      className="w-full px-4 py-3 text-sm bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#0F766E] focus:outline-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="min-h-[46px] px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-950 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors"
                    >
                      Back to Step 1
                    </button>
                    <button
                      type="button"
                      onClick={handleNextFromStep2}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors shadow-xs"
                    >
                      <span>Review & Confirm</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="pb-5 border-b border-slate-100">
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900">
                      3. Review Your Visit Summary
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      Verify your treatment, schedule, and intake details before submitting.
                    </p>
                  </div>

                  <div className="border border-slate-200 rounded-3xl overflow-hidden divide-y divide-slate-200/80">
                    <div className="p-5 sm:p-6 bg-slate-50/70 flex items-start justify-between gap-4">
                      <div className="flex items-start gap-3.5">
                        <div className="w-14 h-14 rounded-2xl overflow-hidden shrink-0 hidden sm:block">
                          <ClinicImage
                            src={selectedServiceObj.image}
                            alt={selectedService}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                            <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Appointment Request</span>
                          </div>
                          <div className="font-display text-base sm:text-lg font-semibold text-slate-900">
                            {selectedService}
                          </div>
                          <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
                            {patientType} · {preferredDate} · {preferredTime}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-semibold text-[#0F766E] hover:underline shrink-0 py-1"
                      >
                        Edit
                      </button>
                    </div>

                    <div className="p-5 sm:p-6 bg-white flex items-start justify-between gap-4">
                      <div className="space-y-1.5 text-sm">
                        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#0F766E]">
                          <UserCheck className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Patient Intake & Coverage</span>
                        </div>
                        <div className="font-semibold text-slate-900">{name}</div>
                        <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
                          DOB: {dob} · {phone} · {email}
                        </div>
                        <div className="text-xs sm:text-sm text-slate-600">
                          {insuranceType}
                          {insuranceCarrier ? ` (${insuranceCarrier})` : ''}
                        </div>
                        {comfortPrefs.length > 0 && (
                          <div className="text-xs text-slate-500 pt-1">
                            Comforts: {comfortPrefs.join(' · ')}
                          </div>
                        )}
                        {notes && (
                          <div className="text-xs text-slate-600 pt-1">Notes: {notes}</div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="text-xs font-semibold text-[#0F766E] hover:underline shrink-0 py-1"
                      >
                        Edit
                      </button>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="min-h-[46px] px-5 py-2.5 text-sm font-semibold text-slate-700 hover:text-slate-950 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors"
                    >
                      Back to Step 2
                    </button>
                    <button
                      type="button"
                      onClick={handleConfirm}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3 text-sm font-semibold text-white bg-[#C84A32] hover:bg-[#B23E28] rounded-full transition-colors shadow-sm"
                    >
                      <span>Confirm Appointment Request</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Right Sidebar: Live Summary + Clinic Details */}
          <aside className="lg:col-span-4 space-y-5">
            {!isConfirmed && (
              <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-4">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Live Visit Summary
                </div>
                <div>
                  <div className="text-xs text-slate-400">Selected Treatment</div>
                  <div className="font-display text-base font-semibold mt-0.5">
                    {selectedService}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-800 text-xs">
                  <div>
                    <div className="text-slate-400">Date</div>
                    <div className="font-semibold mt-0.5 tabular-nums">{preferredDate}</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Status</div>
                    <div className="font-semibold mt-0.5">{patientType}</div>
                  </div>
                </div>
                <div className="pt-2 text-xs text-slate-300 tabular-nums">{preferredTime}</div>
              </div>
            )}

            <div className="bg-white border border-slate-200/90 rounded-3xl p-6 space-y-5">
              <div className="space-y-3 text-sm text-slate-600">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#0F766E] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="font-semibold text-slate-900">{CLINIC_INFO.addressLine1}</div>
                    <div>{CLINIC_INFO.addressLine2}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#0F766E] shrink-0" aria-hidden="true" />
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="font-semibold text-slate-900 hover:text-[#0F766E] tabular-nums"
                  >
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 mb-2.5">
                  <Clock className="w-4 h-4 text-[#0F766E]" aria-hidden="true" />
                  <span>Office Hours</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  {OFFICE_HOURS.map((row) => (
                    <div key={row.days} className="flex justify-between gap-2">
                      <span className="text-slate-500">{row.days}</span>
                      <span className="font-medium text-slate-900 tabular-nums">{row.hours}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
