# PRD — Confident Communicator Club Website Redesign

- **Product:** Single-page bilingual marketing website
- **Coach/founder:** Ruth Enid Gonzalez
- **Owner (planning):** Manifest (PRD) → hands off to Origami (Create) / Matrix (Architecture)
- **Source of truth:** `docs/00-project-brief.md` (this PRD must not contradict it)
- **Date:** 2026-06-22
- **Status:** Approved scope, ready to build

---

## 1. Positioning & Persona

**Positioning statement.** Confident Communicator Club is premium, credibility-first communication coaching that helps non-native English speakers speak authentically and confidently — on stage, on camera, and in interviews.

**Target persona.** Ambitious professionals whose first language is not English (often relocating to or working in English- or Spanish-speaking environments). They are competent in their field but held back by fear of public speaking, accent/confidence anxiety, cultural-fit uncertainty, and high-stakes interviews. Many are bilingual or Spanish-first — both languages must feel native.

**Value proposition.** "Turn fear into confidence." A 12+ year coach (NLP-certified, Cultural Quotient specialist, simultaneous interpreter in three languages) gives you a personalized plan to communicate naturally — spoken and body language — so your expertise finally lands.

---

## 2. Goals & Success Metrics

| Goal | Primary metric | Target (Phase 1 baseline) |
| --- | --- | --- |
| Drive discovery calls | "Book a free call" conversion rate (visitor → booking click) | Establish baseline; instrument in Phase 2 |
| Grow email list | Lead-magnet signups (free guide opt-ins) | Establish baseline |
| Communicate offer clearly | Bounce rate on Services/Pricing section | Lower vs. current site |
| Build trust | Scroll depth to Testimonials/FAQ | Track in Phase 2 |

Note: analytics instrumentation is **deferred to Phase 2**. Phase 1 ships the conversion surfaces and CTAs so metrics can be captured once tracking is added.

---

## 3. Productized Offer Model (3 Tiers)

Three pricing tiers presented as **design slots** with placeholder prices (`$— · final pricing TBD by Ruth`). The three existing programs map into / across these tiers as the delivered content.

| Tier | Positioning | Who it's for | Includes (maps existing programs) | Price | CTA |
| --- | --- | --- | --- | --- | --- |
| **Spark (Starter)** | Single-focus jumpstart | Wants one outcome fast (a talk, a single interview) | One focused track: **Interview Success Training** OR a Public Speaking intensive (tough-question mastery, mock interview, elevator pitch, or stage-fright + vocal presence) | `$—` TBD | Book a free call |
| **Momentum (Core)** | Flagship coaching | Professional building durable confidence | **Public Speaking Mastery** (full: storytelling, vocal & physical presence, speech crafting, audience connection, feedback) + interview prep module | `$—` TBD | Book a free call |
| **Immersion (Premium)** | Relocation + transformation | Relocating / cross-cultural professional needing the full package | Everything in Momentum **+ Cultural Adaptation Coaching** (cultural intelligence, cross-cultural comms, etiquette, relationship-building, language-barrier techniques), ongoing practice & progress | `$—` TBD | Book a free call |

Implementation: tiers render as cards; prices are **clearly marked placeholders**, not blank or fake numbers. The three named programs also remain visible as a Services block (per brief §5) so returning visitors recognize them.

---

## 4. Funnel & CTAs

Awareness → Lead magnet → Free call → Paid program.

| Stage | Surface | CTA (EN / ES) |
| --- | --- | --- |
| Awareness | Hero, Trust bar, About | Primary: **Book a free call** / *Reserva una llamada gratis* |
| Lead magnet | Hero secondary + Lead-magnet section | **Get the free guide** / *Descarga la guía gratis* (email capture, placeholder action) |
| Free call | Booking CTA section | **Book a free call** → booking embed/link |
| Paid program | Services / Pricing tiers | **Book a free call** (each tier) — discovery call is the on-ramp to all paid tiers |

"How it works" reinforces the path: Book free call → Personalized plan → Practice & progress.

---

## 5. Bilingual EN/ES Requirement

- English and Spanish are **both first-class**. No language is a second-class afterthought.
- All visible copy (nav, hero, services, tiers, FAQ, footer, CTAs, form labels, placeholders) sourced from typed dictionaries `src/i18n/en.ts` and `src/i18n/es.ts` via `LanguageProvider` + `t()`.
- Toggle in the header; choice **persists in localStorage**. Default EN; detect `navigator.language` and switch to ES when appropriate.
- Founder story and all real content are translated to ES while keeping the EN source.
- `<html lang>` updates to match the active language.

---

## 6. Information Architecture (single page, in order)

1. Header / Nav — logo, anchor nav, EN/ES toggle, primary CTA "Book a free call"
2. Hero — headline, subhead, dual CTA (Book free call + Get the free guide), real Ruth photo, trust microcopy
3. Trust bar — 12+ years, NLP certified, 3 languages, simultaneous interpreter, Cultural Quotient (CQ)
4. About / Founder story — Ruth's story + real teaching photo
5. Services / Productized tiers — 3 named programs + 3 pricing tier cards with marked price placeholders
5b. How it works — 3-step funnel
6. Testimonials — 3 clearly-marked placeholder slots (no fake names)
7. Lead magnet — email opt-in (placeholder action) + note
8. Booking CTA — booking embed placeholder → calendar page (replaceable with Calendly)
9. FAQ — accordion
10. Footer — brand, nav, real social links, email, language note, copyright

---

## 7. Scope & Phasing

**Phase 1 — THIS BUILD (in scope).**
- Responsive, mobile-first single-page marketing site (Vite + React 18 + TS + Tailwind).
- All 10 sections above; full EN/ES; real Ruth photos + license-clear stock.
- Pricing tiers as design slots with placeholder prices; testimonial placeholders.
- Lead-magnet form and booking as non-functional placeholders (link out to existing calendar page).

**Phase 2 — DEFERRED (do NOT build now; architecture must not block).**
- Native app / PWA.
- Community / "Club" membership area.
- Real booking integration (Calendly/embed wired to live scheduling).
- CMS for content editing.
- Analytics & conversion tracking.
- Functional email capture / ESP integration for the lead magnet.

---

## 8. Acceptance Criteria (QA checklist — testable)

- [ ] Renders correctly and is usable at **375px, 768px, 1280px** widths (mobile-first, no horizontal scroll).
- [ ] **EN/ES toggle works**, swaps all visible copy, and **persists** across reloads (localStorage); ES auto-selected when `navigator.language` is Spanish.
- [ ] `<html lang>` reflects the active language.
- [ ] **No fake testimonials** anywhere; testimonial slots are clearly labeled placeholders (e.g. "Your testimonial here — real client story coming soon").
- [ ] Pricing shown only as **marked placeholders** (`$—` with "final pricing TBD by Ruth"); no invented numbers, no blank cards.
- [ ] **All CTAs present**: "Book a free call" (header, hero, each tier, booking section) and "Get the free guide" (hero + lead magnet).
- [ ] Booking CTA links to the calendar page; lead-magnet form is a visible placeholder that does not silently appear functional.
- [ ] **Real Ruth photos used** for hero and about (`ruth-headshot.webp`, `ruth-teaching.webp`); no scraped/copyrighted imagery; stock avatars never presented as named clients.
- [ ] All 10 sections present and in the specified order with working smooth-scroll anchors.
- [ ] **Builds clean**: `npm install && npm run dev` runs; `npm run build` succeeds with no errors.
- [ ] **Lighthouse-friendly basics**: every image has meaningful `alt` text, one `<h1>`, semantic heading hierarchy, accordion/buttons keyboard-accessible, sufficient color contrast.
- [ ] Real social links and email wired in footer (per brief).

---

## 9. Content the User Must Still Supply

- **Real prices** for the 3 tiers (replace `$—` placeholders).
- **Real testimonials** (client name/role/quote, with consent) to replace placeholder slots.
- **Hi-res photography** if higher quality than current `.webp` assets is desired.
- **Confirmed contact email** (brief flags `ruthenidglez@gmail.com` as needing confirmation — old site obfuscated it).
- **Confirmed booking URL** (Calendly or final scheduling link to replace the calendar-page placeholder).
- **Lead-magnet asset** (the actual free guide PDF/resource) and chosen email/ESP destination.
- Any **verifiable credential proof** if claims (NLP cert, years, interpreter) need backing for the trust bar.
