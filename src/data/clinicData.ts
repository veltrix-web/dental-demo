export type ServiceCategory = 'Preventive' | 'Cosmetic' | 'Restorative';

export interface DentalService {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  featured: boolean;
  image: string;
  imageAlt: string;
  iconName:
    | 'Sparkles'
    | 'ShieldCheck'
    | 'Smile'
    | 'Layers'
    | 'Sun'
    | 'CircleDot'
    | 'HeartHandshake'
    | 'ClockAlert'
    | 'Baby'
    | 'Stethoscope'
    | 'Wind'
    | 'Activity'
    | 'Award';
}

export const CLINIC_INFO = {
  name: 'Kessler Park Dental',
  dentist: 'Dr. Jayme Martinez, DDS',
  addressLine1: '2222 Fort Worth Ave, Suite 110',
  addressLine2: 'Dallas, TX 75211',
  fullAddress: '2222 Fort Worth Ave, Suite 110, Dallas, TX 75211',
  neighborhood: 'Oak Cliff, Dallas',
  phoneDisplay: '(214) 303-9969',
  phoneHref: 'tel:+12143039969',
  rating: '4.9',
  reviewCount: '441',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=2222+Fort+Worth+Ave+Suite+110+Dallas+TX+75211',
};

export const OFFICE_HOURS = [
  {days: 'Monday – Tuesday', hours: '9:00 AM – 5:00 PM', open: true},
  {days: 'Wednesday – Thursday', hours: '7:00 AM – 3:00 PM', open: true},
  {days: 'Friday', hours: '9:00 AM – 2:00 PM', open: true},
  {days: 'Saturday – Sunday', hours: 'Closed', open: false},
];

export const TRUST_HIGHLIGHTS = [
  {
    title: 'Same-Day Emergency Care',
    detail: 'Dedicated daily openings reserved for urgent toothaches and dental injuries.',
    iconName: 'ClockAlert' as const,
  },
  {
    title: 'PPO Insurance Accepted',
    detail: 'In-network with major PPO dental plans with transparent benefit checks.',
    iconName: 'ShieldCheck' as const,
  },
  {
    title: 'Nitrous Sedation Available',
    detail: 'Gentle relaxation options to help anxious patients feel completely at ease.',
    iconName: 'Wind' as const,
  },
  {
    title: 'Early Morning Hours',
    detail: 'Open at 7:00 AM Wednesday and Thursday for convenient before-work visits.',
    iconName: 'Sun' as const,
  },
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'checkups-cleanings',
    title: 'Checkups & Cleanings',
    description: 'Thorough exams, gentle cleanings, and digital X-rays for lasting oral health.',
    category: 'Preventive',
    featured: true,
    image: '/src/assets/images/service_checkup_cleaning_1796221151133.jpg',
    imageAlt: 'Dental clinician reviewing digital scan with smiling patient during a checkup',
    iconName: 'ShieldCheck',
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    description: 'Tailored aesthetic treatments designed to harmonize and brighten your smile.',
    category: 'Cosmetic',
    featured: true,
    image: '/src/assets/images/service_cosmetic_smile_1796221151028.jpg',
    imageAlt: 'Confident smiling patient showcasing natural cosmetic dental aesthetics',
    iconName: 'Sparkles',
  },
  {
    id: 'invisalign',
    title: 'Invisalign',
    description: 'Clear, removable aligners that straighten teeth discreetly and comfortably.',
    category: 'Cosmetic',
    featured: true,
    image: '/src/assets/images/service_invisalign_aligners_1796221152319.jpg',
    imageAlt: 'Crystal-clear orthodontic aligners beside a sage-teal travel case',
    iconName: 'Smile',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: 'Permanent, natural-looking tooth replacements that restore bite strength.',
    category: 'Restorative',
    featured: true,
    image: '/src/assets/images/service_implants_restorative_1796221152203.jpg',
    imageAlt: 'Precision ceramic dental implant crown model on stone studio surface',
    iconName: 'CircleDot',
  },
  {
    id: 'porcelain-veneers',
    title: 'Porcelain Veneers',
    description: 'Custom-crafted ceramic shells to refine tooth shape, shade, and symmetry.',
    category: 'Cosmetic',
    featured: true,
    image: '/src/assets/images/service_whitening_bright_1796221152604.jpg',
    imageAlt: 'Smiling adult patient relaxing comfortably in a modern dental aesthetic chair',
    iconName: 'Layers',
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    description: 'Safe, effective whitening options for noticeably brighter smiles without sensitivity.',
    category: 'Cosmetic',
    featured: true,
    image: '/src/assets/images/hero_editorial_smile_1796221149736.jpg',
    imageAlt: 'Dentist consulting with a smiling patient in a bright modern clinic',
    iconName: 'Sun',
  },
  {
    id: 'emergency-dentistry',
    title: 'Emergency Dentistry',
    description: 'Same-day appointments reserved for sudden pain, broken teeth, or swelling.',
    category: 'Restorative',
    featured: true,
    image: '/src/assets/images/modern_dental_suite_1796220675809.jpg',
    imageAlt: 'Calm sunlit modern dental treatment suite ready for urgent same-day care',
    iconName: 'ClockAlert',
  },
  {
    id: 'childrens-dentistry',
    title: "Children's Dentistry",
    description: 'Patient, friendly checkups that help kids build confident lifelong habits.',
    category: 'Preventive',
    featured: true,
    image: '/src/assets/images/hero_dental_family_1796220673844.jpg',
    imageAlt: 'Smiling parents and children chatting with a gentle family dentist',
    iconName: 'Baby',
  },
  {
    id: 'crowns-bridges',
    title: 'Crowns & Bridges',
    description: 'Durable, tooth-colored restorations that protect weakened teeth or span gaps.',
    category: 'Restorative',
    featured: false,
    image: '/src/assets/images/service_implants_restorative_1796221152203.jpg',
    imageAlt: 'Custom ceramic dental restoration model and precision tools',
    iconName: 'Award',
  },
  {
    id: 'dentures',
    title: 'Dentures',
    description: 'Comfortable partial and full dentures crafted for a secure, natural fit.',
    category: 'Restorative',
    featured: false,
    image: '/src/assets/images/service_checkup_cleaning_1796221151133.jpg',
    imageAlt: 'Dentist reviewing comfortable custom restorative plan with patient',
    iconName: 'HeartHandshake',
  },
  {
    id: 'root-canals',
    title: 'Root Canals',
    description: 'Gentle endodontic therapy to relieve infection and preserve your natural tooth.',
    category: 'Restorative',
    featured: false,
    image: '/src/assets/images/modern_dental_suite_1796220675809.jpg',
    imageAlt: 'Serene dental treatment suite equipped for comfortable restorative care',
    iconName: 'Activity',
  },
  {
    id: 'periodontal-therapy',
    title: 'Periodontal Therapy',
    description: 'Targeted gum care to treat inflammation and protect supporting bone.',
    category: 'Preventive',
    featured: false,
    image: '/src/assets/images/dr_jayme_martinez_portrait_1796221760233.jpg',
    imageAlt: 'Dr. Jayme Martinez in sunlit dental studio focused on preventive gum health',
    iconName: 'Stethoscope',
  },
  {
    id: 'sedation-dentistry',
    title: 'Sedation Dentistry',
    description: 'Calming nitrous oxide sedation for a relaxed, stress-free appointment.',
    category: 'Preventive',
    featured: false,
    image: '/src/assets/images/patient_lounge_comfort_1796220674636.jpg',
    imageAlt: 'Calm hospitality lounge designed to help anxious patients feel at ease',
    iconName: 'Wind',
  },
];

export const PATIENT_COMFORTS = [
  {
    id: 'ceiling-tvs',
    title: 'Ceiling-Mounted TVs',
    description:
      'Lean back and catch up on your favorite shows or relaxing visuals mounted directly above every treatment chair.',
    iconName: 'Tv' as const,
  },
  {
    id: 'beverage-bar',
    title: 'Complimentary Beverage Bar',
    description:
      'Enjoy fresh coffee, tea, or chilled water in our calm reception lounge before your visit begins.',
    iconName: 'Coffee' as const,
  },
  {
    id: 'nitrous-sedation',
    title: 'Nitrous Oxide Sedation',
    description:
      'Safe, gentle laughing gas that eases dental anxiety within minutes and wears off quickly after care.',
    iconName: 'Wind' as const,
  },
];

export const AFFORDABILITY_OPTIONS = [
  {
    id: 'ppo-insurance',
    label: 'In-Network Coverage',
    title: 'Major PPO Insurance Plans',
    description:
      'We are in-network with major PPO dental insurance providers and file claims on your behalf with clear cost estimates upfront.',
    ctaText: 'Verify Your Coverage',
  },
  {
    id: 'membership-plan',
    label: 'No Insurance Needed',
    title: 'In-House Membership Plan',
    description:
      'Designed for uninsured patients and families—covering routine preventive checkups, cleanings, and savings on treatment.',
    ctaText: 'Ask About Membership',
  },
  {
    id: 'carecredit',
    label: 'Flexible Monthly Payments',
    title: 'CareCredit Financing',
    description:
      'Break larger cosmetic or restorative treatments into manageable monthly payments with promotional financing options.',
    ctaText: 'Explore Financing',
  },
];

export const PLACEHOLDER_REVIEWS = [
  {
    id: 'rev-1',
    patientName: 'Sample Review — Elena R.',
    visitType: 'Checkup & Cleaning',
    rating: 5,
    quote:
      'Placeholder testimonial: Dr. Martinez and the entire Oak Cliff team made me feel completely comfortable from the moment I walked in. The 7:00 AM Wednesday slot was so convenient before work.',
  },
  {
    id: 'rev-2',
    patientName: 'Sample Review — Marcus T.',
    visitType: 'Same-Day Emergency Visit',
    rating: 5,
    quote:
      'Placeholder testimonial: I woke up with a cracked molar and called right when they opened. They saw me the same day, explained every step clearly, and fixed it without any stress.',
  },
  {
    id: 'rev-3',
    patientName: 'Sample Review — Sofia & Family',
    visitType: "Children's & Family Care",
    rating: 5,
    quote:
      'Placeholder testimonial: Our whole family comes here. The kids actually enjoy the ceiling-mounted TVs, and the team always checks our PPO benefits clearly before any treatment.',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'cleaning-cost',
    question: 'How much does a routine checkup and cleaning cost?',
    answer:
      'With an in-network PPO dental plan, routine preventive checkups and cleanings are typically covered at or near 100%. For patients without traditional dental insurance, our in-house membership plan covers preventive visits and provides predictable savings—just call (214) 303-9969 or submit a request below for an exact breakdown.',
  },
  {
    id: 'same-day',
    question: 'Do you offer same-day appointments for dental emergencies?',
    answer:
      'Yes. We reserve daily appointment openings specifically for urgent dental needs such as severe toothaches, broken teeth, lost crowns, or swelling. Call us directly at (214) 303-9969 as early as possible and our team will prioritize getting you out of pain.',
  },
  {
    id: 'implants',
    question: 'Are dental implants handled in-house at your Oak Cliff office?',
    answer:
      'Yes—Dr. Jayme Martinez provides comprehensive implant dentistry and custom restorations right here at our Fort Worth Ave office, coordinating everything from 3D treatment planning to your final crown, bridge, or implant-supported denture.',
  },
  {
    id: 'sedation',
    question: 'What sedation options are available if I feel nervous about dental visits?',
    answer:
      'We offer gentle nitrous oxide sedation alongside a calm, unhurried pace, ceiling-mounted TVs, and clear communication at every step. Nitrous oxide helps you stay relaxed and comfortable while allowing you to recover quickly after your appointment.',
  },
];
