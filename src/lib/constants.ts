// Centralized links & nav config.
// NOTE: BOOKING_URL is the existing calendar page — replace with a Calendly embed/URL when ready.
export const BOOKING_URL = 'https://confidentcommunicatorclub.com/calendar-page';

// REAL socials (from project brief).
export const SOCIALS = {
  facebook: 'https://www.facebook.com/ruth.e.gonzalez.12/',
  instagram: 'https://www.instagram.com/ruth_enid_gonzalez/',
  linkedin: 'https://il.linkedin.com/in/ruth-enid-gonzalez-a84b6647',
};

// NOTE: confirm this email with Ruth — the old site obfuscated it.
export const CONTACT_EMAIL = 'ruthenidglez@gmail.com';

// Section anchor ids + i18n nav key. Order matters (matches page order).
export const NAV_ITEMS = [
  { id: 'about', key: 'about' },
  { id: 'services', key: 'services' },
  { id: 'pricing', key: 'pricing' },
  { id: 'how', key: 'how' },
  { id: 'faq', key: 'faq' },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]['key'];
