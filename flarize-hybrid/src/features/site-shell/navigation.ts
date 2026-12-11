import { anchor, flarizePage, SECTION_IDS } from '@/shared/config/site';

// Site navigation. Links point to the main flarize.com site except the
// current page ("Hybrid solar"), which is this site.

export interface NavLink {
  label: string;
  href: string;
  isCurrent?: boolean;
}

export interface NavGroup {
  id: string;
  label: string;
  links: NavLink[];
  isActive?: boolean;
}

export type NavItem = NavLink | NavGroup;

export const isNavGroup = (item: NavItem): item is NavGroup => 'links' in item;

const CURRENT_PAGE: NavLink = { label: 'Hybrid solar', href: anchor(SECTION_IDS.top), isCurrent: true };

export const MAIN_NAV: NavItem[] = [
  {
    id: 'our-solutions',
    label: 'Our Solutions',
    isActive: true,
    links: [
      CURRENT_PAGE,
      { label: 'Residential', href: flarizePage('residential') },
      { label: 'Commercial', href: flarizePage('commercial') },
      { label: 'Group Purchase', href: flarizePage('group-purchase') },
      { label: 'Our Projects', href: flarizePage('projects') },
      { label: 'Solar Referral Program', href: flarizePage('solar-referral-program') },
    ],
  },
  { label: 'How Flarize Works', href: flarizePage('how-flarize-works') },
  {
    id: 'tools',
    label: 'Tools',
    links: [
      { label: 'Calculate your savings', href: flarizePage('advanced-calculator') },
      { label: 'Calculate your EMI', href: flarizePage('emi-calculator') },
      { label: 'Compare solar options', href: flarizePage('solar-comparison') },
      { label: 'Choose the right inverter', href: flarizePage('inverter-comparison') },
    ],
  },
  { label: 'About Us', href: flarizePage('about') },
];

export const FOOTER_NAV: { title: string; links: NavLink[] }[] = [
  {
    title: 'Solutions',
    links: [
      { label: 'Hybrid solar', href: anchor(SECTION_IDS.top) },
      { label: 'Residential', href: flarizePage('residential') },
      { label: 'Commercial', href: flarizePage('commercial') },
      { label: 'Group Purchase', href: flarizePage('group-purchase') },
      { label: 'Compare solar options', href: flarizePage('solar-comparison') },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Solar Referral Program', href: flarizePage('solar-referral-program') },
      { label: 'How Flarize Works', href: flarizePage('how-flarize-works') },
      { label: 'Our Projects', href: flarizePage('projects') },
      { label: 'Contact Us', href: flarizePage('contactus') },
      { label: 'About Us', href: flarizePage('about') },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Solar Warranty', href: flarizePage('solar-warranty') },
      { label: 'Government Subsidies', href: flarizePage('subsidy') },
      { label: 'Inverter comparison', href: flarizePage('inverter-comparison') },
      { label: 'FAQs', href: flarizePage('faq') },
      { label: 'Blogs', href: flarizePage('blog') },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Cookie Policy', href: flarizePage('cookie-policy') },
      { label: 'Legal Policy', href: flarizePage('legal-policy') },
      { label: 'Terms of Service', href: flarizePage('terms') },
    ],
  },
];
