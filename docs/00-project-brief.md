# Project Brief — Confident Communicator Club redesign (Cortex canonical)

## Client
- Brand: **Confident Communicator Club**
- Coach/founder: **Ruth Enid Gonzalez**
- Niche: Communication coaching for **non-native English speakers** (professionals relocating / on stage / on camera / in interviews).
- Bilingual: **English + Spanish** (full EN/ES toggle required).
- Existing site (to improve): https://confidentcommunicatorclub.com/

## Approved scope decisions (do not deviate)
- **Build NOW:** responsive marketing website only. Must look and work great on phone/tablet/desktop. Mobile-first.
- **Defer:** native app / PWA = future phase. Architecture should not block it, but DO NOT build it now.
- **Imagery:** reuse Ruth's real photos (already downloaded) + license-clear stock. No scraped/copyrighted images.
- **No fake testimonials.** The current site's "Jane Doe" testimonials are a known defect. Use clearly-marked empty placeholder slots labeled e.g. "Your testimonial here — real client story coming soon".

## Canonical tech stack (all build agents MUST use this)
- **Vite + React 18 + TypeScript**
- **Tailwind CSS** for styling (design tokens via tailwind.config + CSS vars)
- Single-page marketing site with section anchors + smooth scroll.
- EN/ES via a lightweight i18n context (no heavy lib): a `LanguageProvider` + `t()` reading from a typed dictionary `src/i18n/{en,es}.ts`. Persist choice in localStorage; default EN, detect `navigator.language` for ES.
- Components in `src/components/`, sections in `src/sections/`.
- Images live in `/public/images/` and are referenced as `/images/...`.
- Must run with `npm install && npm run dev` and build with `npm run build`.

## Required page sections (single page, in order)
1. **Header / Nav** — logo, anchor nav, EN/ES toggle, primary CTA "Book a free call".
2. **Hero** — headline, subhead, dual CTA (Book free call + Get the free guide), Ruth real photo, trust microcopy.
3. **Trust bar** — credentials/stats: 12+ years, NLP certified, 3 languages, simultaneous interpreter, Cultural Quotient (CQ). (Marked as real where verified from old site.)
4. **About / Founder story** — Ruth's story (from source content), real teaching photo.
5. **Services / Productized tiers** — 3 programs (Public Speaking Mastery, Cultural Adaptation Coaching, Interview Success Training) PLUS a productized **pricing tiers** block with 3 packages and clearly-marked PRICE PLACEHOLDER slots (e.g. "$—" with note "final pricing TBD by Ruth"). Each tier: name, who it's for, what's included, CTA.
5b. **How it works** — simple 3-step funnel (Book free call -> Personalized plan -> Practice & progress).
6. **Testimonials** — 3 clearly-marked PLACEHOLDER slots (NOT fake names). Visually designed but obviously awaiting real content.
7. **Lead magnet** — free resource opt-in (email capture form, non-functional placeholder action) + note.
8. **Booking CTA** — embedded booking placeholder pointing to https://confidentcommunicatorclub.com/calendar-page (replaceable with Calendly/booking embed).
9. **FAQ** — accordion (reuse themes from old site).
10. **Footer** — brand, nav, real social links, email, language note, copyright.

## Real content (verbatim source — translate to ES, keep EN)
### Founder story (Ruth Enid)
"Hello! I'm Ruth Enid... I help non-native English speakers gain confidence in public speaking. With over 12 years of experience teaching Cultural Quotient (CQ), background in Neuro-Linguistic Programming (NLP), experience teaching professionals English and Spanish. As a presenter, narrator, and simultaneous interpreter in three languages, I connect with people of various cultures. I specialize in training individuals to speak authentically and naturally on stage or on camera (spoken + body language), and I support those preparing for job interviews and relocating to English- or Spanish-speaking countries."

### Services
- **Public Speaking Mastery** — "Transform your fear into confidence with tailored coaching." Includes: stage-fright management, storytelling, vocal & physical presence, speech crafting, audience connection, feedback.
- **Cultural Adaptation Coaching** — "Navigate your new environment with confidence." Includes: cultural intelligence, cross-cultural communication, etiquette, relationship-building, language-barrier techniques.
- **Interview Success Training** — "Step into interviews with self-assurance." Includes: tough-question mastery, body language, mock interviews, elevator pitch, stress management, Zoom interview expertise.

### Contact / social (REAL — use these)
- Email: ruthenidglez@gmail.com  (NOTE: confirm exact email with Ruth — old site obfuscated it)
- Facebook: https://www.facebook.com/ruth.e.gonzalez.12/
- Instagram: https://www.instagram.com/ruth_enid_gonzalez/
- LinkedIn: https://il.linkedin.com/in/ruth-enid-gonzalez-a84b6647
- Booking: https://confidentcommunicatorclub.com/calendar-page

## Image inventory (in /public/images)
- `logo.webp` — brand logo (500x500)
- `ruth-headshot.webp` — REAL Ruth, smiling headshot (portrait) — hero/about
- `ruth-teaching.webp` — REAL Ruth, teaching at whiteboard (portrait) — about/credibility
- `service-public-speaking.webp` — stock studio microphone — Public Speaking card
- `service-interview.webp` — stock coaching session — Interview/Cultural card
- `avatar-stock-1.webp`, `avatar-stock-2.webp` — generic stock people cutouts (optional decorative; do NOT present as named clients)

## Brand positioning seed
Premium, warm, credibility-first. Audience = ambitious professionals who are non-native English speakers. Tone: empowering, human, expert. Avoid template/generic SaaS feel. Strong contrast, generous whitespace, real photography, confident typography.
