export interface NavLinkItem {
  label: string;
  to: string;
  hasSubmenu?: boolean;
}

export interface PillarItem {
  number: string;
  label: string;
  lead: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  to: string;
}

export interface HighlightTile {
  eyebrow: string;
  value: string;
  caption: string;
  tone: 'cream' | 'ink' | 'white' | 'sand';
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  timeAgo: string;
  initials: string;
  avatarBg: string;
  rating: number;
  quote: string;
}

export interface ShowcaseCardItem {
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  to: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Pillars', to: '/#pillars' },
  { label: 'Philosophy', to: '/philosophy' },
  { label: 'Features', to: '/#highlights' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'Contact', to: '/#contact' },
];

export const PILLARS: PillarItem[] = [
  {
    number: '01',
    label: 'Medication Dashboard',
    lead: 'Structured daily care built around clarity, dosage accuracy and calm.',
    description:
      'Add, update and safely archive prescriptions with clear instructions and flexible schedules. Every medication stays organized without losing historical dose records required for future clinical reviews.',
    image: '/images/pillar-dashboard.png',
    imageAlt: 'Minimalist daily medication planner and analog clock on linen desk',
    ctaLabel: 'Open Dashboard',
    to: '/dashboard',
  },
  {
    number: '02',
    label: 'Accessible Alerts',
    lead: 'Timely, high-contrast reminders computed in your exact timezone.',
    description:
      'CareClock notifies patients when a dose is due and enables generous one-click Taken or Skipped logging. No server-clock drift, no confusing clutter — just a clear prompt when it matters most.',
    image: '/images/pillar-alerts.png',
    imageAlt: 'Warm sunlit bedside table with water carafe and minimalist lamp',
    ctaLabel: 'Try Live Alerts',
    to: '/dashboard#alerts',
  },
  {
    number: '03',
    label: 'Adherence History',
    lead: 'Seeing every dose clearly to support better doctor consultations.',
    description:
      'A chronological log of Taken, Missed and Skipped doses keeps long-term health conversations grounded in real data. Review adherence rates in seconds and bring a clean printed summary to every appointment.',
    image: '/images/pillar-history.png',
    imageAlt: 'Warm medical consultation table with clean folder and ceramic cup',
    ctaLabel: 'View History',
    to: '/history',
  },
];

export const HIGHLIGHT_TILES: HighlightTile[] = [
  {
    eyebrow: '30-Day Adherence',
    value: '96.4%',
    caption: 'Consistent on-time dosing across morning & evening schedules',
    tone: 'cream',
  },
  {
    eyebrow: 'Next Scheduled',
    value: '08:00',
    caption: 'Metformin 500 mg — Take with breakfast and water',
    tone: 'ink',
  },
  {
    eyebrow: 'One-Click Logging',
    value: 'Taken',
    caption: 'High-contrast accessible actions designed for every age',
    tone: 'white',
  },
  {
    eyebrow: 'Grace Period',
    value: '2 hrs',
    caption: 'Pending doses automatically transition to Missed after window',
    tone: 'sand',
  },
  {
    eyebrow: 'Timezone Accuracy',
    value: 'Local',
    caption: 'Reminders calculated strictly from the patient profile timezone',
    tone: 'white',
  },
  {
    eyebrow: 'Safe Archiving',
    value: 'Zero Loss',
    caption: 'Paused prescriptions preserve full historical dose logs',
    tone: 'cream',
  },
  {
    eyebrow: 'Consultation View',
    value: 'Print-Ready',
    caption: 'Clean chronological records formatted for doctor visits',
    tone: 'sand',
  },
  {
    eyebrow: 'Current Streak',
    value: '14 Days',
    caption: 'Two consecutive weeks with zero missed cardiac doses',
    tone: 'ink',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: '1',
    name: 'Eleanor Wright',
    role: 'Patient, 72',
    timeAgo: '2 months ago',
    initials: 'EW',
    avatarBg: '#7A3E48',
    rating: 5,
    quote:
      'Managing six daily prescriptions used to feel overwhelming. CareClock makes every morning calm, readable and unmistakable — one tap and I know I have taken my medication.',
  },
  {
    id: '2',
    name: 'Marcus Patel',
    role: 'Family Caregiver',
    timeAgo: '3 months ago',
    initials: 'MP',
    avatarBg: '#2F5D46',
    rating: 5,
    quote:
      'My father lives with hypertension and diabetes. Having the exact history of Taken versus Missed doses ready for his cardiologist appointment completely changed our consultations.',
  },
  {
    id: '3',
    name: 'Claire Henderson',
    role: 'Chronic Care Patient',
    timeAgo: '4 months ago',
    initials: 'CH',
    avatarBg: '#4E4466',
    rating: 5,
    quote:
      'Other apps are noisy and cluttered with tiny buttons. CareClock feels peaceful and trustworthy, and the timezone-accurate reminders stayed reliable even while traveling.',
  },
  {
    id: '4',
    name: 'Dr. David Okafor',
    role: 'Internal Medicine',
    timeAgo: '5 months ago',
    initials: 'DO',
    avatarBg: '#3D5A6C',
    rating: 5,
    quote:
      'When patients bring a clear chronological adherence log to a follow-up visit, we make safer dosage decisions together. CareClock preserves archived medications beautifully.',
  },
  {
    id: '5',
    name: 'Priya Nair',
    role: 'Daughter & Caregiver',
    timeAgo: '5 months ago',
    initials: 'PN',
    avatarBg: '#8A6234',
    rating: 5,
    quote:
      'The 2-hour grace period rule prevents accidental confusion while keeping records completely honest. It gives our entire family quiet confidence every single day.',
  },
];

export const SHOWCASE_CARDS: ShowcaseCardItem[] = [
  {
    title: 'Daily Routine',
    subtitle: 'Manage active prescriptions, dosages and clear reminders.',
    image: '/images/pillar-dashboard.png',
    imageAlt: 'Daily medication routine desk setup',
    to: '/dashboard',
  },
  {
    title: 'Consultations',
    subtitle: 'Review chronological adherence logs ready for your physician.',
    image: '/images/pillar-history.png',
    imageAlt: 'Doctor consultation adherence review',
    to: '/history',
  },
];

export const FOOTER_CORE_LINKS = [
  { label: 'Medication Dashboard', to: '/dashboard' },
  { label: 'Accessible Alerts', to: '/dashboard#alerts' },
  { label: 'Adherence History', to: '/history' },
  { label: 'Doctor Summary View', to: '/history' },
];

export const FOOTER_EXPLORE_LINKS = [
  { label: 'Philosophy', to: '/philosophy' },
  { label: 'Three Pillars', to: '/#pillars' },
  { label: 'Inside CareClock', to: '/#highlights' },
  { label: 'Patient Stories', to: '/#reviews' },
  { label: 'Contact Support', to: '/#contact' },
];
