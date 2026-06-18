import { HC } from './theme';

export type Currency = { code: string; symbol: string; rate: number };
export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1.0 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.79 },
  { code: 'SGD', symbol: 'S$', rate: 1.35 },
];

export type Category = 'wellness' | 'lessons' | 'beauty' | 'home' | 'creative';
export const CATEGORIES: { key: Category; label: string; icon: string }[] = [
  { key: 'wellness', label: 'Wellness', icon: 'spa' },
  { key: 'lessons', label: 'Lessons', icon: 'school' },
  { key: 'beauty', label: 'Beauty', icon: 'content-cut' },
  { key: 'home', label: 'Home', icon: 'chair' },
  { key: 'creative', label: 'Creative', icon: 'palette' },
];

export type SessionOption = {
  id: string;
  minutes: number;
  name: string;
  note?: string;
  priceUsd: number;
};

export type Review = { author: string; role: string; stars: number; text: string };

export type Listing = {
  id: string;
  pro: string;
  initials: string;
  title: string;
  category: Category;
  area: string;
  distanceMi: number;
  rating: number;
  reviewCount: number;
  sessionsDone: number;
  yearsExp: number;
  idVerified: boolean;
  backgroundChecked: boolean;
  instantBook: boolean;
  accent: string;
  about: string;
  included: string[];
  sessions: SessionOption[];
  reviews: Review[];
};

export const fromPriceUsd = (l: Listing): number =>
  Math.min(...l.sessions.map((s) => s.priceUsd));

export const MEMBER = {
  name: 'Jordan Avery',
  initials: 'JA',
  email: 'jordan@email.com',
  since: '2024',
};

export const LISTINGS: Listing[] = [
  {
    id: 'maya',
    pro: 'Maya Rivera',
    initials: 'MR',
    title: 'Deep-tissue & sports massage',
    category: 'wellness',
    area: 'Bernal Heights - travels to you',
    distanceMi: 1.2,
    rating: 4.96,
    reviewCount: 213,
    sessionsDone: 1240,
    yearsExp: 6,
    idVerified: true,
    backgroundChecked: true,
    instantBook: true,
    accent: HC.terracotta,
    about:
      'Licensed massage therapist focused on deep-tissue and sports recovery. I bring the table, oils and fresh linens to you - all you need is a quiet corner.',
    included: [
      '60 minutes hands-on therapy',
      'Table, oils & fresh linens',
      'Free cancellation up to 24h',
    ],
    sessions: [
      { id: 'm60', minutes: 60, name: 'Full body', note: 'Most popular', priceUsd: 90 },
      { id: 'm90', minutes: 90, name: 'Deep recovery', note: 'Best for athletes', priceUsd: 130 },
      { id: 'm120', minutes: 120, name: 'Full reset', priceUsd: 165 },
    ],
    reviews: [
      { author: 'Daniel K.', role: 'Client', stars: 5, text: 'Maya completely loosened up my lower back. Professional and on time.' },
      { author: 'Priya S.', role: 'Client', stars: 5, text: 'Best mobile massage I have booked. Brought everything, zero fuss.' },
    ],
  },
  {
    id: 'daniel',
    pro: 'Daniel Kwon',
    initials: 'DK',
    title: 'Guitar lessons - all levels',
    category: 'lessons',
    area: 'Mission District - online or in person',
    distanceMi: 0.9,
    rating: 4.9,
    reviewCount: 88,
    sessionsDone: 640,
    yearsExp: 9,
    idVerified: true,
    backgroundChecked: true,
    instantBook: false,
    accent: HC.sage,
    about:
      'Berklee-trained guitarist teaching everything from first chords to gigging confidence. Lessons tailored to the songs you actually want to play.',
    included: [
      '60 minutes one-to-one coaching',
      'Personalised practice plan',
      'Recording of key parts',
    ],
    sessions: [
      { id: 'd45', minutes: 45, name: 'Single lesson', note: 'Most booked', priceUsd: 45 },
      { id: 'd60', minutes: 60, name: 'Deep dive', priceUsd: 60 },
    ],
    reviews: [
      { author: 'Aria L.', role: 'Client', stars: 5, text: 'Always prepared and respectful of time. Great energy in every lesson.' },
    ],
  },
  {
    id: 'priya',
    pro: 'Priya Sharma',
    initials: 'PS',
    title: 'Hair & colour studio',
    category: 'beauty',
    area: 'Hayes Valley studio',
    distanceMi: 2.1,
    rating: 5.0,
    reviewCount: 156,
    sessionsDone: 980,
    yearsExp: 8,
    idVerified: true,
    backgroundChecked: true,
    instantBook: true,
    accent: HC.gold,
    about:
      'Balayage and colour specialist. Quiet, unhurried studio sessions with a tailored toner and a finish that grows out beautifully.',
    included: ['Consultation & colour map', 'Cut, colour & gloss', 'Aftercare kit'],
    sessions: [
      { id: 'p120', minutes: 120, name: 'Cut & colour', note: 'Most popular', priceUsd: 120 },
      { id: 'p180', minutes: 180, name: 'Full transformation', priceUsd: 210 },
    ],
    reviews: [
      { author: 'Sofia G.', role: 'Client', stars: 5, text: 'Exactly the colour I asked for. Studio is gorgeous.' },
    ],
  },
  {
    id: 'aria',
    pro: 'Aria Lindqvist',
    initials: 'AL',
    title: 'Vinyasa & restorative yoga',
    category: 'wellness',
    area: 'Dolores Park - 0.8 mi',
    distanceMi: 0.8,
    rating: 4.95,
    reviewCount: 102,
    sessionsDone: 720,
    yearsExp: 7,
    idVerified: true,
    backgroundChecked: true,
    instantBook: true,
    accent: HC.forest,
    about:
      'Slow, breath-led vinyasa and restorative sessions for every body. Mats and props provided - just bring yourself.',
    included: ['60 minutes guided practice', 'Mat, blocks & bolster', 'Free cancellation up to 24h'],
    sessions: [
      { id: 'a60', minutes: 60, name: 'Vinyasa flow', note: 'Most popular', priceUsd: 55 },
      { id: 'a75', minutes: 75, name: 'Restorative', priceUsd: 70 },
    ],
    reviews: [
      { author: 'Marcus B.', role: 'Client', stars: 5, text: 'Calm, clear cues. Left feeling brand new.' },
    ],
  },
  {
    id: 'marcus',
    pro: 'Marcus Bell',
    initials: 'MB',
    title: 'Power yoga & mobility',
    category: 'wellness',
    area: 'Noe Valley - 1.4 mi',
    distanceMi: 1.4,
    rating: 4.88,
    reviewCount: 64,
    sessionsDone: 410,
    yearsExp: 5,
    idVerified: true,
    backgroundChecked: false,
    instantBook: false,
    accent: HC.terracottaDeep,
    about:
      'Strength-focused power yoga and mobility work for athletes and desk-bound bodies alike. Expect to sweat and to move better.',
    included: ['60 minutes guided session', 'Mobility assessment', 'Take-home mobility plan'],
    sessions: [
      { id: 'mb60', minutes: 60, name: 'Power flow', note: '2 slots today', priceUsd: 60 },
      { id: 'mb90', minutes: 90, name: 'Mobility intensive', priceUsd: 85 },
    ],
    reviews: [
      { author: 'Jordan A.', role: 'Client', stars: 5, text: 'Tough but exactly what my hips needed.' },
    ],
  },
  {
    id: 'sofia',
    pro: 'Sofia Greco',
    initials: 'SG',
    title: 'Prenatal & gentle flow',
    category: 'wellness',
    area: 'Bernal Heights - 2.0 mi',
    distanceMi: 2.0,
    rating: 4.99,
    reviewCount: 47,
    sessionsDone: 320,
    yearsExp: 6,
    idVerified: true,
    backgroundChecked: true,
    instantBook: false,
    accent: HC.peach,
    about:
      'Specialised prenatal and gentle flow sessions, trimester-aware and always unrushed. A calm hour that meets you where your body is today.',
    included: ['60 minutes gentle practice', 'Props & bolsters provided', 'Trimester-aware sequencing'],
    sessions: [
      { id: 's60', minutes: 60, name: 'Gentle flow', note: 'Most popular', priceUsd: 65 },
    ],
    reviews: [
      { author: 'Priya S.', role: 'Client', stars: 5, text: 'So gentle and reassuring through my third trimester.' },
    ],
  },
];

export const byId = (id: string): Listing =>
  LISTINGS.find((l) => l.id === id) ?? LISTINGS[0];

export type ChatMessage = { text: string; mine?: boolean; system?: boolean };
export const CONVERSATION: ChatMessage[] = [
  { text: 'Hi Jordan! Looking forward to Thursday. Any areas you would like me to focus on?' },
  { text: 'Mostly lower back and shoulders - I have been at the desk a lot lately!', mine: true },
  { text: 'Got it - I will bring a heat pack too. We will get that loosened up.' },
  { text: 'Booking confirmed - Thu Jun 18, 11:30 AM', system: true },
  { text: 'Perfect, thank you! See you then.', mine: true },
];

export type ModerationItem = {
  id: string;
  kind: string;
  subject: string;
  reason: string;
  reporter: string;
};
export const MODERATION: ModerationItem[] = [
  { id: 'rep1', kind: 'Listing report', subject: 'Untitled bootcamp - Sand Hill', reason: 'Off-platform payment request', reporter: 'auto-flag' },
  { id: 'rep2', kind: 'Review flagged', subject: 'Review on "Power yoga & mobility"', reason: 'Possible spam / promo link', reporter: 'Marcus B.' },
  { id: 'rep3', kind: 'ID re-check', subject: 'Provider: T. Okafor', reason: 'Selfie match below threshold', reporter: 'verification' },
];

export const TIME_SLOTS = ['9:00 AM', '11:30 AM', '2:00 PM', '4:00 PM', '6:30 PM'];

export const THREADS: { id: string; preview: string; time: string; unread: boolean }[] = [
  { id: 'maya', preview: 'Got it - I will bring a heat pack too.', time: '2m', unread: true },
  { id: 'daniel', preview: 'Sounds good, see you Saturday!', time: '1h', unread: false },
  { id: 'priya', preview: 'Your colour kit is ready to collect.', time: '3d', unread: false },
];
