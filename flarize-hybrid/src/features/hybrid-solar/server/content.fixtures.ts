import type {
  Benefit,
  ComparisonRow,
  LifeMoment,
  Project,
  ServiceArea,
  Stat,
  SupportService,
} from '../schemas/content.schema';

// Static page content from the approved design. Replace with API responses
// in content.queries.ts; the shapes are already the API contract.

export const STATS: Stat[] = [
  {
    id: 'experience',
    label: 'Years of experience',
    value: '8+',
    description: { lead: 'Years of making solar ', accent: 'simple & accessible.', trail: '' },
  },
  {
    id: 'projects',
    label: 'Projects',
    value: '400+',
    description: { lead: 'Projects powering ', accent: 'homes & businesses', trail: '' },
  },
  {
    id: 'rating',
    label: 'Customer rating',
    value: '4.9/5',
    description: { lead: 'Average ', accent: 'rating from customers', trail: ' we’ve installed for.' },
  },
  {
    id: 'capacity',
    label: 'kW installed',
    value: '2,000+',
    description: { lead: '', accent: 'kW clean energy', trail: ' enabled' },
  },
];

export const BENEFITS: Benefit[] = [
  {
    id: 'bill',
    icon: 'bill',
    title: 'A lighter bill every month',
    body: 'Your solar panels cover a good part of your daytime use, so you buy less from KSEB and worry less at month-end.',
    isFeatured: false,
  },
  {
    id: 'evenings',
    icon: 'battery',
    title: 'Evenings that stay yours',
    body: 'Surplus solar is stored in the afternoon and used after sunset, when the family is home and your power needs peak.',
    isFeatured: true,
  },
  {
    id: 'calm',
    icon: 'bulb',
    title: 'Calm when the grid goes down',
    body: 'Selected essentials like fans, lights, the fridge and Wi-Fi keep running when the grid fails. No generator, no noise.',
    isFeatured: false,
  },
];

export const LIFE_MOMENTS: LifeMoment[] = [
  { id: 'dinner', icon: 'bulb', title: 'Lights stay on at dinner', body: 'Evenings stay bright and together.' },
  { id: 'work', icon: 'laptop', title: 'Work without interruptions', body: 'Keep your meetings and deadlines on track.' },
  { id: 'sleep', icon: 'moon', title: 'Wake up refreshed', body: 'Enjoy a more comfortable night’s sleep.' },
  { id: 'fridge', icon: 'wifi', title: 'Fridge cold, Wi-Fi on', body: 'Food stays safe, calls stay on.' },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  { id: 'generation', feature: 'Solar generation', onGrid: 'Yes', hybrid: 'Yes', isHybridYes: true },
  { id: 'storage', feature: 'Battery storage', onGrid: 'No', hybrid: 'Yes', isHybridYes: true },
  {
    id: 'bill',
    feature: 'Electricity bill reduction',
    onGrid: 'Yes, usually the strongest per rupee invested',
    hybrid: 'Yes',
    isHybridYes: true,
  },
  {
    id: 'backup',
    feature: 'Power-cut backup',
    onGrid: 'No: shuts down when the grid fails',
    hybrid: 'Yes, for selected circuits',
    isHybridYes: true,
  },
  {
    id: 'utilisation',
    feature: 'Solar utilisation',
    onGrid: 'Surplus typically exported to the grid as it is generated',
    hybrid: 'Charges the battery first, then exports if still spare',
    isHybridYes: false,
  },
  {
    id: 'investment',
    feature: 'Initial investment',
    onGrid: 'Generally more economical',
    hybrid: 'Higher, because of the battery',
    isHybridYes: false,
  },
  {
    id: 'suited',
    feature: 'Best suited for',
    onGrid: 'Homes with reliable power focused on savings',
    hybrid: 'Homes with frequent cuts or essential loads to protect',
    isHybridYes: false,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'pathirappally',
    location: 'Pathirappally, Alappuzha',
    installedOn: '2026-05',
    image: {
      src: '/images/pr-pathirappally.webp',
      width: 720,
      height: 540,
      alt: 'Rooftop solar panels on a raised frame in Pathirappally, Alappuzha',
    },
  },
  {
    id: 'eara',
    location: 'Eara, Alappuzha',
    installedOn: '2026-04',
    image: { src: '/images/pr-eara.webp', width: 720, height: 540, alt: 'Rooftop solar array in Eara, Alappuzha' },
  },
  {
    id: 'kuttanad',
    location: 'Kuttanad, Alappuzha',
    installedOn: '2026-05',
    image: {
      src: '/images/pr-kuttanad.webp',
      width: 720,
      height: 540,
      alt: 'Elevated solar panels among coconut palms in Kuttanad, Alappuzha',
    },
  },
];

export const SUPPORT_SERVICES: SupportService[] = [
  {
    id: 'energy-loss-guarantee',
    icon: 'energy',
    title: 'Energy Loss Guarantee',
    lines: [
      'If your system is down beyond the terms in your agreement, we credit you for the lost power. Written down, not vague.',
    ],
    tone: 'lemon',
  },
  {
    id: 'support-layers',
    icon: 'headset',
    title: '3-layer support system',
    lines: ['WhatsApp support first', 'Remote troubleshooting', 'On-site technician when needed'],
    tone: 'mint',
  },
  {
    id: 'dashboard',
    icon: 'monitoring',
    title: 'Real-time dashboard',
    lines: ['Track your power, battery, savings and any alerts from one simple app on your phone.'],
    tone: 'leaf',
  },
  {
    id: 'care-plans',
    icon: 'solar-panel',
    title: 'Solar Care Plans',
    lines: ['Optional yearly cleaning, battery health checks and priority service. Free for your first year.'],
    tone: 'peach',
  },
];

export const SERVICE_AREA: ServiceArea = {
  state: 'Kerala',
  districts: [
    'Ernakulam',
    'Thiruvananthapuram',
    'Kozhikode',
    'Thrissur',
    'Alappuzha',
    'Kollam',
    'Kottayam',
    'Palakkad',
    'Malappuram',
    'Kannur',
    'Kasaragod',
    'Pathanamthitta',
    'Idukki',
    'Wayanad',
  ],
};
