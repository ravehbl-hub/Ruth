// Centralized links & nav config.
// NOTE: BOOKING_URL is the existing calendar page — replace with a Calendly embed/URL when ready.
export const BOOKING_URL = 'https://confidentcommunicatorclub.com/calendar-page';

// REAL socials (from project brief).
export const SOCIALS = {
  instagram: 'https://www.instagram.com/ruth_enid_gonzalez/',
  linkedin: 'https://il.linkedin.com/in/ruth-enid-gonzalez-a84b6647',
};

// Drives the footer link and the contact form's mailto target.
export const CONTACT_EMAIL = 'ruthe@confidentcommunicatorclub.com';

// Client logo bar. Company names are proper nouns and are NOT translated.
//
// Each `logo` points at a file under public/images/logos/. Drop the official asset in at that
// exact path and it renders automatically — no code change needed. Until the file exists the
// component falls back to a text wordmark, so missing logos degrade gracefully instead of 404ing
// a broken image.
//
// Use each company's official asset from its own brand/press kit. Do not substitute a redrawn or
// approximated logo: these are third-party trademarks, and an inexact copy misrepresents the mark.
export const COMPANIES: { name: string; logo: string }[] = [
  { name: 'IAI', logo: '/images/logos/iai.svg' },
  { name: 'EY', logo: '/images/logos/ey.svg' },
  { name: 'Dan Accadia Hotel', logo: '/images/logos/dan-accadia-hotel.svg' },
  { name: 'SodaStream International', logo: '/images/logos/sodastream.svg' },
  { name: 'EL AL', logo: '/images/logos/el-al.svg' },
  { name: 'Solel Boneh', logo: '/images/logos/solel-boneh.svg' },
  { name: 'UPS', logo: '/images/logos/ups.svg' },
  { name: 'Israel Railways', logo: '/images/logos/israel-railways.svg' },
];

// Section anchor ids + i18n nav key. Order matters (matches page order).
export const NAV_ITEMS = [
  { id: 'about', key: 'about' },
  { id: 'services', key: 'services' },
  { id: 'how', key: 'how' },
  { id: 'faq', key: 'faq' },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]['key'];

// Pricing is intentionally absent from all nav lists; the section itself stays on the
// page and is still reachable via /#pricing.
export const SECONDARY_NAV_ITEMS = NAV_ITEMS;

// Per-program detail screens (/services/<slug>). `key` indexes t.services.items;
// `image` reuses the same photo as the home-page service card.
export const SERVICE_PAGES = [
  { slug: 'public-speaking', key: 'publicSpeaking', image: '/images/service-public-speaking.webp' },
  { slug: 'cultural-adaptation', key: 'cultural', image: '/images/service-cultural.webp' },
  { slug: 'interview-success', key: 'interview', image: '/images/service-interview.webp' },
] as const;

export type ServicePage = (typeof SERVICE_PAGES)[number];
