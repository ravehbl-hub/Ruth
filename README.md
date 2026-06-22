# Confident Communicator Club — Marketing Website

A responsive, bilingual (English / Spanish) single-page marketing website for **Confident Communicator Club**, the communication-coaching practice of **Ruth Enid Gonzalez**. It helps non-native English speakers turn fear into confidence — on stage, on camera, and in interviews.

## Tech stack

- **Vite** + **React 18** + **TypeScript**
- **Tailwind CSS v3** (design tokens in `tailwind.config.js`, CSS vars in `src/index.css`)
- Fonts: **Fraunces** (display) + **Inter** (body/UI), loaded via Google Fonts in `index.html`
- No heavy i18n library — a lightweight typed `LanguageProvider` + `useLanguage()` context

## Run it

```bash
npm install      # install dependencies
npm run dev      # start the dev server (Vite, http://localhost:5173)
npm run build    # type-check (tsc -b) + production build to /dist
npm run preview  # preview the production build locally
```

## Bilingual (EN / ES)

- All visible copy lives in typed dictionaries: `src/i18n/en.ts` and `src/i18n/es.ts` (ES is type-checked against the EN shape, so the two can never drift out of sync).
- The header pill toggles language. The choice **persists in `localStorage`**; default is English, and Spanish is auto-selected when `navigator.language` starts with `es`.
- `document.documentElement.lang` is kept in sync with the active language.
- Spanish copy was written to read naturally for a native Spanish speaker, not machine-translated word-for-word.

## Project structure

```
src/
  components/   reusable UI primitives (Button, Header, Footer, cards, Icon, ...)
  sections/     page sections in order (Hero, TrustBar, About, Services, ...)
  i18n/         en.ts, es.ts dictionaries + LanguageProvider
  lib/          constants (links, nav) + useReducedMotion hook
  App.tsx       composes header + sections + footer
  main.tsx      app entry, wraps App in LanguageProvider
public/images/  brand + photo assets (referenced as /images/...)
```

## Accessibility & motion

- Semantic landmarks (`header`/`nav`/`main`/`section`/`footer`), one `<h1>`, ordered headings, skip-link.
- Visible `focus-visible` rings on all interactive elements; mobile drawer traps focus and closes on `Esc`.
- All images have meaningful `alt`; decorative shapes are `aria-hidden`.
- Scroll-reveal and hover lifts are tasteful and fully respect `prefers-reduced-motion`.

## Image attribution

- `ruth-headshot.webp`, `ruth-teaching.webp`, `logo.webp` — **real assets** reused from Ruth's current site (confidentcommunicatorclub.com).
- `service-public-speaking.webp`, `service-interview.webp` — license-clear **stock** used only as card media with a brand overlay (never presented as clients).
- `avatar-stock-1.webp`, `avatar-stock-2.webp` — generic stock, **not used as named clients** (testimonial slots use empty placeholder avatars).

## CONTENT THE CLIENT MUST SUPPLY

These are intentionally marked as placeholders in the build and must be replaced before launch:

1. **Real prices** for the three tiers (Spark / Momentum / Immersion) — currently shown as `$—` with a "pricing finalized soon" note.
2. **Real testimonials** (name, role, quote, with consent) — the three testimonial cards are clearly-marked empty placeholders. No fake names are used anywhere.
3. **Hi-res photography** if higher quality than the current `.webp` assets is desired.
4. **Confirmed contact email** — `ruthenidglez@gmail.com` is flagged in code (`src/lib/constants.ts`) as needing confirmation; the old site obfuscated it.
5. **Confirmed booking URL** — currently links to `https://confidentcommunicatorclub.com/calendar-page`; replace with the final Calendly/scheduling link (and optionally an inline embed in `src/sections/Booking.tsx`).
6. **Lead-magnet asset + ESP** — the email form (`src/components/LeadMagnetForm.tsx`) is a non-functional placeholder; wire it to a real provider and supply the actual free guide.

## Scope notes (Phase 1)

This build is the responsive marketing site only. Native app / PWA, membership area, real booking + ESP integration, CMS, and analytics are **deferred to Phase 2** (the architecture does not block them).
