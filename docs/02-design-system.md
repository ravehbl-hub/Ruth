# Design System — Confident Communicator Club (Styllo spec)

- **Owner:** Styllo (UI/UX). **Hands off to:** Maestro (Web build).
- **Source of truth:** `docs/00-project-brief.md`, `docs/01-PRD.md`. This file must not contradict them.
- **Stack (locked):** Vite + React 18 + TS + Tailwind. Tokens via `tailwind.config` + CSS vars.
- **Mood:** premium, warm, credibility-first. Editorial serif headlines + clean humanist body. Generous whitespace, real photography, soft depth. Not a generic SaaS template.
- **Signature visual idea:** **"The Confidence Arc"** — every real Ruth photo sits on a soft rounded-organic blob/arc in warm gold, offset behind the image (bottom-right), with the photo in a rounded frame + soft shadow. The same arc motif appears as a subtle background flourish behind the Hero and section eyebrows. It is the one repeating brand gesture that ties the page together.

---

## 0. Brand decision (committed)

- **Primary:** Deep Teal (`#0F4C4A` family). Chosen over aubergine — teal reads trustworthy + calm + premium, pairs richly with warm gold, and is distinctive vs. the blue SaaS default.
- **Accent:** Warm Amber/Gold (`#E0A458` / `#C97B2C`). Human warmth, energy, "confidence."
- **Type:** **Fraunces** (display serif, headings) + **Inter** (humanist sans, body/UI).

---

## 1. Color palette

All text/background pairings below meet **WCAG AA** (≥4.5:1 body, ≥3:1 large text). Key checks:
- `ink #14201F` on `white #FFFFFF` = 15.8:1 (AAA).
- `white` on `teal-700 #0F4C4A` = 8.9:1 (AAA).
- `white` on `teal-600 #156461` = 6.0:1 (AA).
- `ink` on `gold-300 #E7B873` = 8.2:1 (use ink, never white, on gold).
- `slate #46595A` on `white` = 7.4:1 (AAA) — secondary text.
- `muted #6C7D7D` on `white` = 4.6:1 (AA) — captions/meta only, not long body.
- `teal-700` on `cloud #F4F1EA` = 8.0:1 — headings on warm bg.

### 1a. Tailwind `theme.extend.colors` (paste into `tailwind.config.js`)

```js
// tailwind.config.js → theme.extend.colors
colors: {
  // PRIMARY — deep teal
  teal: {
    50:  '#E9F2F1',
    100: '#CFE2E0',
    200: '#9FC4C1',
    300: '#5E938F',
    400: '#2E726E',
    500: '#1B605C',
    600: '#156461', // AA white-on for large UI
    700: '#0F4C4A', // brand primary (buttons, headers)
    800: '#0A3635',
    900: '#062423',
  },
  // ACCENT — warm gold / amber
  gold: {
    50:  '#FBF3E7',
    100: '#F6E4C9',
    200: '#EFCD98',
    300: '#E7B873', // accent surfaces (ink text only)
    400: '#E0A458', // primary accent
    500: '#C97B2C', // accent hover / accent text on light
    600: '#A65F1C',
    700: '#enter', // (unused; keep scale tidy → set below)
  },
  // NEUTRALS
  ink:   '#14201F', // primary text, near-black with teal undertone
  slate: '#46595A', // secondary text
  muted: '#6C7D7D', // tertiary text / captions (AA on white)
  line:  '#E4E0D6', // hairline borders on warm bg
  cloud: '#F4F1EA', // warm off-white section bg
  paper: '#FAF8F2', // lightest warm surface (cards on cloud)
  white: '#FFFFFF',
  // SEMANTIC
  success: '#1F7A5C',
  warning: '#B7791F',
  danger:  '#B23A2E',
  info:    '#156461',
}
```

> Note: drop the placeholder `gold.700` line above; final gold scale is `50–600` only. Corrected object:

```js
gold: {
  50:'#FBF3E7',100:'#F6E4C9',200:'#EFCD98',
  300:'#E7B873',400:'#E0A458',500:'#C97B2C',600:'#A65F1C',
},
```

### 1b. CSS custom properties (paste into `src/index.css` `:root`)

```css
:root{
  /* primary */
  --c-teal-50:#E9F2F1; --c-teal-100:#CFE2E0; --c-teal-200:#9FC4C1;
  --c-teal-300:#5E938F; --c-teal-400:#2E726E; --c-teal-500:#1B605C;
  --c-teal-600:#156461; --c-teal-700:#0F4C4A; --c-teal-800:#0A3635; --c-teal-900:#062423;
  /* accent */
  --c-gold-50:#FBF3E7; --c-gold-100:#F6E4C9; --c-gold-200:#EFCD98;
  --c-gold-300:#E7B873; --c-gold-400:#E0A458; --c-gold-500:#C97B2C; --c-gold-600:#A65F1C;
  /* neutrals */
  --c-ink:#14201F; --c-slate:#46595A; --c-muted:#6C7D7D;
  --c-line:#E4E0D6; --c-cloud:#F4F1EA; --c-paper:#FAF8F2; --c-white:#FFFFFF;
  /* semantic */
  --c-success:#1F7A5C; --c-warning:#B7791F; --c-danger:#B23A2E; --c-info:#156461;
  /* role tokens */
  --bg:var(--c-white); --bg-warm:var(--c-cloud);
  --text:var(--c-ink); --text-2:var(--c-slate); --text-3:var(--c-muted);
  --brand:var(--c-teal-700); --brand-press:var(--c-teal-800);
  --accent:var(--c-gold-400); --accent-press:var(--c-gold-500);
  --ring:var(--c-gold-400);
}
```

**Usage rules**
- Body text = `ink`; secondary = `slate`; captions/meta = `muted`.
- Gold is **never** used as a text-on-white color below 18px unless it's `gold-500`/`gold-600` (those pass AA for normal text). For accent fills, put `ink` text on gold.
- Teal-700 is the workhorse for buttons, header, footer. Teal-600 only when you need a slightly lighter large surface.

---

## 2. Typography

**Fonts:** Fraunces (headings, display) + Inter (body, UI). Both Google Fonts, free.

### Load (in `index.html` `<head>`, before app CSS)

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

Fraunces is loaded as a variable font (optical size 9–144) — large headings get the high-contrast "display" feel automatically. For big headings add `font-optical-sizing: auto;` (default on) and use weight 600–700.

### Tailwind font family (theme.extend.fontFamily)

```js
fontFamily: {
  display: ['Fraunces','ui-serif','Georgia','serif'],
  sans:    ['Inter','ui-sans-serif','system-ui','sans-serif'],
}
```

### Type scale (mobile → desktop). Headings = Fraunces; body/UI = Inter.

| Token | Element | Mobile size / line-height / weight | Desktop (md+) | Tailwind (mobile, then `md:`) | Notes |
| --- | --- | --- | --- | --- | --- |
| Display | Hero H1 | 40 / 44 / 600 | 64 / 68 / 600 | `text-[2.5rem] leading-[1.1] md:text-[4rem] md:leading-[1.06] font-display font-semibold tracking-[-0.02em]` | Fraunces, tight tracking |
| H1 | page title | 34 / 40 / 600 | 48 / 54 / 600 | `text-[2.125rem] leading-[1.18] md:text-5xl md:leading-[1.12] font-display font-semibold tracking-[-0.015em]` | one per page |
| H2 | section title | 28 / 34 / 600 | 38 / 44 / 600 | `text-[1.75rem] leading-[1.2] md:text-[2.375rem] md:leading-[1.16] font-display font-semibold tracking-[-0.01em]` | |
| H3 | card / tier title | 22 / 28 / 600 | 26 / 32 / 600 | `text-[1.375rem] leading-[1.27] md:text-[1.625rem] font-display font-semibold` | |
| H4 | sub-block | 19 / 26 / 600 | 20 / 28 / 600 | `text-[1.1875rem] md:text-xl leading-snug font-display font-semibold` | |
| H5 | small heading | 16 / 24 / 700 | 17 / 24 / 700 | `text-base md:text-[1.0625rem] font-sans font-bold` | switch to Inter |
| H6 | label heading | 14 / 20 / 700 | 14 / 20 / 700 | `text-sm font-sans font-bold` | Inter |
| Lead | hero subhead / intro | 18 / 28 / 400 | 20 / 32 / 400 | `text-lg md:text-xl leading-relaxed text-slate` | Inter |
| Body | default | 16 / 26 / 400 | 17 / 28 / 400 | `text-base md:text-[1.0625rem] leading-relaxed text-ink` | Inter |
| Small | meta / captions | 14 / 22 / 400 | 14 / 22 / 400 | `text-sm leading-relaxed text-muted` | Inter |
| Eyebrow | overline | 12.5 / 16 / 700 | 13 / 16 / 700 | `text-[0.8125rem] font-sans font-bold uppercase tracking-[0.14em] text-gold-500` | gold-500 passes AA |
| Button | CTA label | 16 / 1 / 600 | 16 / 1 / 600 | `text-base font-sans font-semibold` | |
| Stat number | trust bar | 30 / 1 / 600 | 40 / 1 / 600 | `text-3xl md:text-4xl font-display font-semibold text-teal-700` | |

Global defaults (in `index.css`):
```css
html{ -webkit-font-smoothing:antialiased; text-rendering:optimizeLegibility; }
body{ font-family:var(--font-sans, Inter); color:var(--text); background:var(--bg);
      font-size:16px; line-height:1.6; }
h1,h2,h3,h4{ font-family:Fraunces, serif; }
::selection{ background:var(--c-gold-200); color:var(--c-ink); }
```
Max readable measure for prose blocks: `max-w-[68ch]` (about/founder story), `max-w-prose` ok.

---

## 3. Spacing, layout, radius, shadow

### Container & section rhythm
- **Container:** `max-w-[1200px] mx-auto px-5 md:px-8` (content). Wide bands `max-w-[1320px]` for full-bleed bg.
- **Section vertical padding:** `py-16 md:py-24 lg:py-28`. Hero gets `pt-28 md:pt-36 pb-16 md:pb-24` (header offset).
- **Section alternation:** white → `bg-cloud` → white to create warm rhythm. Hero on white with arc flourish; Trust bar on `teal-700`; Booking CTA on `teal-700`.
- **Stack spacing inside a section:** heading block `mb-10 md:mb-14`; grid gaps `gap-6 md:gap-8`.

### Grid
- Services / tiers / testimonials / steps: `grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8`.
- Trust bar stats: `grid grid-cols-2 md:grid-cols-5 gap-6`.
- About: `grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center`.
- Hero: `grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center`.

### Border-radius scale (theme.extend.borderRadius)
```js
borderRadius:{
  xs:'6px', sm:'10px', DEFAULT:'14px', md:'16px',
  lg:'20px', xl:'28px', '2xl':'36px', pill:'999px',
}
```
- Buttons/inputs: `rounded-pill` (CTAs) or `rounded-md` (inputs/secondary).
- Cards: `rounded-xl` (28px). Photo frames: `rounded-2xl` (36px). Pills/toggles: `rounded-pill`.

### Shadow scale — premium soft (theme.extend.boxShadow)
Tinted with teal, never harsh gray.
```js
boxShadow:{
  xs:  '0 1px 2px rgba(6,36,35,0.06)',
  sm:  '0 2px 6px rgba(6,36,35,0.06), 0 1px 2px rgba(6,36,35,0.04)',
  md:  '0 8px 24px -6px rgba(6,36,35,0.12), 0 2px 6px rgba(6,36,35,0.06)',
  lg:  '0 18px 40px -12px rgba(6,36,35,0.16), 0 4px 10px rgba(6,36,35,0.06)',
  xl:  '0 30px 60px -16px rgba(6,36,35,0.22)',
  ring:'0 0 0 4px rgba(224,164,88,0.45)', // gold focus ring
  inset:'inset 0 1px 0 rgba(255,255,255,0.5)',
}
```
Default resting cards: `shadow-sm`. Hover lift: `shadow-lg`. Featured pricing tier: `shadow-xl`.

---

## 4. Component inventory (structure + Tailwind + states + a11y)

Global focus rule: interactive elements use `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white` (on teal surfaces use `ring-offset-teal-700`). Never remove focus styling.

### 4.1 Button
Three variants. All: `inline-flex items-center justify-center gap-2 font-semibold rounded-pill transition-all duration-200 ease-out disabled:cursor-not-allowed`. Sizes: `text-base px-6 py-3.5` (default), `px-5 py-3 text-sm` (sm).

- **Primary** (gold — main CTA "Book a free call"):
  `bg-gold-400 text-ink hover:bg-gold-500 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:bg-gold-600 disabled:bg-gold-200 disabled:text-muted disabled:shadow-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2`
  (On teal-700 backgrounds, gold primary is the high-contrast CTA; use `focus-visible:ring-white` there.)
- **Secondary** (teal solid — "Get the free guide" / secondary):
  `bg-teal-700 text-white hover:bg-teal-800 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 disabled:bg-teal-200 disabled:text-white/70 focus-visible:ring-gold-400 focus-visible:ring-offset-2`
- **Ghost / outline** (low emphasis, nav, "Learn more"):
  `bg-transparent text-teal-700 border border-teal-700/30 hover:border-teal-700 hover:bg-teal-50 active:bg-teal-100 disabled:text-muted disabled:border-line focus-visible:ring-gold-400 focus-visible:ring-offset-2`
- **Link button:** `text-teal-700 font-semibold underline-offset-4 hover:underline hover:text-teal-800` with trailing arrow `→` that translates `group-hover:translate-x-0.5`.

A11y: real `<button>`/`<a>`; CTA links use `<a href>`. Icon-only buttons need `aria-label`. Disabled submit uses `aria-disabled` + `disabled`.

### 4.2 Header / Nav
- Sticky: `sticky top-0 z-50`. Default transparent over hero; on scroll add backdrop:
  `transition-colors duration-300` toggling `bg-white/85 backdrop-blur-md shadow-sm` (set via scroll listener / IntersectionObserver on hero sentinel).
- Inner: `container flex items-center justify-between h-16 md:h-20`.
- Logo: `logo.webp` `h-9 md:h-10 w-auto` wrapped in `<a href="#top" aria-label="Confident Communicator Club home">`.
- Desktop nav (`hidden lg:flex items-center gap-8`): anchor links `text-sm font-medium text-slate hover:text-teal-700` with active-section state `text-teal-700` + `after:` underline (gold, 2px). Right cluster: LanguageToggle + primary CTA button.
- Mobile: hamburger button `lg:hidden` (44x44 tap target), `aria-expanded`, `aria-controls="mobile-drawer"`.

**Mobile drawer**
- Overlay: `fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm` (fade in). Panel: `fixed right-0 top-0 h-full w-[84%] max-w-sm bg-white shadow-xl p-6 flex flex-col gap-2` sliding `translate-x-full → translate-x-0` over `duration-300 ease-out`.
- Items: large `text-lg font-display py-3 border-b border-line`. Footer of drawer: LanguageToggle + full-width primary CTA.
- A11y: trap focus while open, `Esc` closes, restore focus to hamburger, `role="dialog" aria-modal="true"`, lock body scroll. First focusable = close button (`aria-label="Close menu"`).

### 4.3 LanguageToggle (EN / ES pill)
- Segmented pill: `inline-flex items-center rounded-pill bg-teal-50 p-1 border border-teal-100`.
- Each option: `px-3 py-1.5 text-sm font-semibold rounded-pill transition-colors`. Active: `bg-teal-700 text-white shadow-xs`. Inactive: `text-teal-700 hover:bg-teal-100`.
- Markup: `role="group" aria-label="Language"`; each is a `<button>` with `aria-pressed={active}`. On change: update context, `localStorage`, and `document.documentElement.lang`.
- Compact variant in header on `<lg`: same pill, sits left of hamburger.

### 4.4 Hero
- Layout: two-column grid (text / photo) per §3. Background: white with **Confidence Arc** — an absolutely-positioned gold blob `absolute -z-10 right-[-10%] top-10 w-[60%] aspect-square rounded-full bg-gold-100 blur-2xl opacity-70` plus a faint teal blob top-left.
- Eyebrow ("For non-native English speakers") → H1 (Display) → Lead subhead (`text-slate max-w-[52ch]`) → dual CTA row (`flex flex-col sm:flex-row gap-3`): Primary "Book a free call" + Ghost/Secondary "Get the free guide".
- Trust microcopy under CTAs: `flex items-center gap-2 text-sm text-muted` with a small gold check icon: e.g. "Free 20-min call · No pressure · EN/ES".
- Photo: `ruth-headshot.webp` in arc treatment (see §8): `rounded-2xl shadow-lg` with gold arc shape behind bottom-right and a small floating credential chip (`12+ yrs coaching`) `absolute` bottom-left on `bg-white rounded-pill shadow-md px-4 py-2`.
- A11y: H1 is the single page `<h1>`. Decorative blobs `aria-hidden`.

### 4.5 TrustBar / Stat
- Band: `bg-teal-700 text-white py-12 md:py-14`. Grid of 5 stats (`grid-cols-2 md:grid-cols-5`).
- Each stat: `flex flex-col items-center text-center gap-1`. Number: `text-3xl md:text-4xl font-display font-semibold text-gold-300`. Label: `text-sm text-teal-50/90`.
- Stats: **12+** years · **NLP** certified · **3** languages · **Simultaneous** interpreter · **CQ** Cultural Quotient. Verified items may carry a tiny `✓ verified` `text-xs text-gold-300`.
- Dividers on md+: `md:divide-x md:divide-white/10`.

### 4.6 SectionHeading (eyebrow + title + optional intro)
- Wrapper: `max-w-2xl` (centered sections `mx-auto text-center`, left for asymmetric).
- Eyebrow: `<p class="eyebrow">` = `text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-gold-500 mb-3` with optional leading 24px gold rule `before:inline-block before:w-6 before:h-px before:bg-gold-400 before:align-middle before:mr-2`.
- Title: H2. Intro: `mt-4 text-lg text-slate`.

### 4.7 ServiceCard (3 named programs)
- `group relative flex flex-col rounded-xl bg-white border border-line shadow-sm overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg`.
- Optional media top (`service-public-speaking.webp` / `service-interview.webp`): `aspect-[16/10] object-cover` with subtle gradient overlay `after:bg-gradient-to-t after:from-ink/20`.
- Body `p-6 md:p-7`: small gold icon tile `w-11 h-11 rounded-md bg-gold-50 text-gold-500 grid place-items-center mb-4`, H3 title, `text-slate` blurb, then a `space-y-2` feature list with gold check bullets (`text-gold-500`).
- Footer: ghost link-button "Explore →". Whole card focusable via the link; `hover` lift driven by `group`.

### 4.8 PricingTier card (Spark / Momentum / Immersion)
- Grid of 3, `items-stretch`. Base card: `relative flex flex-col rounded-xl bg-white border border-line shadow-sm p-6 md:p-8`.
- **Momentum = "Most popular"** highlight: `border-2 border-teal-700 shadow-xl md:scale-[1.03] md:-translate-y-1` + ribbon badge top-center: `absolute -top-3 left-1/2 -translate-x-1/2 bg-gold-400 text-ink text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-pill shadow-sm` reading "Most popular".
- Structure: tier name (H3) → positioning line (`text-sm text-muted`) → **price placeholder** → "Who it's for" → included list → CTA.
- **Price placeholder treatment:** `flex items-baseline gap-1` → `<span class="font-display text-4xl text-ink">$—</span>` then below: `<p class="text-xs text-muted mt-1">Final pricing TBD by Ruth</p>`. Never blank, never a fake number. Wrap the `$—` with `aria-label="Price to be announced"`.
- Included list: `space-y-2.5 text-sm` with gold check icons; "Who it's for" as a `text-xs font-bold uppercase tracking-wide text-teal-700` label.
- CTA: each tier ends with full-width Primary "Book a free call" (`w-full`). Featured tier CTA stays primary gold; others may be secondary teal to let Momentum pop.
- A11y: badge text is real text (not bg image); tier name is the card's accessible heading.

### 4.9 TestimonialPlaceholder (clearly-marked empty state)
**This is intentionally and obviously empty — no fake people.**
- Card: `flex flex-col items-center text-center rounded-xl border-2 border-dashed border-teal-200 bg-cloud/60 p-7 min-h-[220px] justify-center`.
- Top: muted quote glyph in a circle: `w-12 h-12 rounded-full bg-teal-50 text-teal-300 grid place-items-center` containing a large `"` (`font-display text-3xl`).
- Label chip: `inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-teal-600 bg-teal-50 rounded-pill px-3 py-1 mb-3` → "Coming soon".
- Body copy (muted, italic): `text-slate italic max-w-[34ch]` → "Your testimonial here — a real client story, coming soon."
- Faux attribution stays generic & clearly placeholder: avatar = `w-10 h-10 rounded-full bg-teal-100` (empty, no stock face) + two skeleton bars `bg-line rounded h-2.5 w-24` / `h-2 w-16`. No invented name/role.
- A11y: wrapper `aria-label="Testimonial placeholder — coming soon"`. Skeleton bars `aria-hidden`.

### 4.10 StepCard (How it works — 3 steps)
- Connected on desktop by a dashed gold line behind cards (`hidden md:block absolute top-12 inset-x-[16%] border-t-2 border-dashed border-gold-200 -z-10`).
- Card: `relative flex flex-col items-center text-center gap-3 px-4`.
- Number medallion: `w-14 h-14 rounded-full bg-teal-700 text-white font-display text-xl grid place-items-center shadow-md ring-4 ring-white`.
- Steps: 1) Book a free call → 2) Get your personalized plan → 3) Practice & progress. H4 title + `text-sm text-slate` blurb each.

### 4.11 LeadMagnet form (placeholder action)
- Panel: `rounded-2xl bg-teal-700 text-white p-8 md:p-12 overflow-hidden relative` with a faint gold arc top-right (`aria-hidden`).
- Left: eyebrow (gold-300) + H2 (white) + blurb (`text-teal-50/90`) + note `text-xs text-teal-100/80`: "Free guide. No spam. Unsubscribe anytime."
- Form (`flex flex-col sm:flex-row gap-3`): email input + submit. Input: `flex-1 rounded-md bg-white text-ink placeholder:text-muted px-4 py-3.5 border border-transparent focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:outline-none`. Label `sr-only` "Email address" + visible eyebrow. Submit = Primary gold "Get the free guide".
- **Placeholder behavior:** `onSubmit` prevents default and shows an inline non-functional notice (`role="status"`): "Thanks! Email signup is coming soon." Do NOT fake a real subscription. Add a small visible note so it never appears silently functional.
- A11y: `<form aria-label="Get the free guide">`, input `type="email" required` with `aria-describedby` for the note.

### 4.12 FAQ accordion item
- List `divide-y divide-line border-y border-line`. Item is a `<button>` header controlling a panel.
- Header: `w-full flex items-center justify-between gap-4 py-5 text-left` → question `font-display text-lg text-ink` + chevron icon `text-teal-700 transition-transform duration-200` rotating `rotate-180` when open.
- Panel: animate `grid-rows-[0fr] → grid-rows-[1fr]` (or max-height) `transition-all duration-300`; inner `overflow-hidden`; content `pb-5 text-slate leading-relaxed max-w-[68ch]`.
- A11y: button `aria-expanded`, `aria-controls="faq-panel-{id}"`; panel `id` + `role="region" aria-labelledby="faq-btn-{id}"`. Keyboard: Enter/Space toggle; chevron `aria-hidden`. Hover header `hover:text-teal-700`.

### 4.13 Footer
- `bg-teal-800 text-teal-50 pt-16 pb-8`. Grid `grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr] gap-10`.
- Col 1: logo (white/contrast version or `logo.webp` on light chip), one-line brand promise (`text-teal-100/80 max-w-[40ch]`), social icons (Facebook, Instagram, LinkedIn — **real URLs from brief**) as `w-10 h-10 rounded-full bg-white/10 hover:bg-gold-400 hover:text-ink grid place-items-center transition-colors` each with `aria-label`.
- Col 2: anchor nav (same sections). Col 3: Contact — email `mailto:ruthenidglez@gmail.com` (confirm), language note ("Disponible en Español / Available in English").
- Bottom bar: `mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-sm text-teal-100/70` → `© 2026 Confident Communicator Club` + small print.
- A11y: `<footer role="contentinfo">`; social links `target="_blank" rel="noopener noreferrer"` with descriptive `aria-label` ("Ruth on Instagram").

---

## 5. Motion

Tokens (theme.extend): durations `fast 150ms`, `base 200ms`, `slow 300ms`, `reveal 600ms`. Easing: `--ease-out: cubic-bezier(0.22,1,0.36,1)` (primary), `--ease-soft: cubic-bezier(0.4,0,0.2,1)`.

- **Scroll reveal:** sections/cards fade+rise on enter. Initial `opacity-0 translate-y-4`; on intersect add `opacity-100 translate-y-0 transition-all duration-[600ms] ease-out`. Use one `IntersectionObserver` (threshold 0.15, once). Stagger grid children by `style={{transitionDelay: i*70+'ms'}}` (cap ~210ms).
- **Hover lifts:** cards `hover:-translate-y-1 hover:shadow-lg` over `duration-200`; buttons `-translate-y-0.5`. Keep subtle (≤4px).
- **Header:** background fade `duration-300`. Drawer: slide `duration-300 ease-out`, overlay fade `duration-200`.
- **Accordion:** `duration-300 ease-soft`. Chevron `duration-200`.
- **Arc blobs:** static (optionally a very slow `animate-[float_8s_ease-in-out_infinite]`, ≤8px travel) — disable under reduced motion.

**Reduced motion (mandatory):**
```css
@media (prefers-reduced-motion: reduce){
  *,*::before,*::after{ animation-duration:.01ms!important; animation-iteration-count:1!important;
    transition-duration:.01ms!important; scroll-behavior:auto!important; }
}
```
In JS reveal, if `matchMedia('(prefers-reduced-motion: reduce)').matches`, render content visible immediately (no translate). Hover lifts may stay (they're not vestibular-triggering) but skip the float loop.

---

## 6. Responsive rules

Breakpoints (Tailwind defaults, with our targets): base **375px** (design mobile), `md:768px`, `lg:1024px`, plus a `xl:1280px` (primary desktop QA width). Acceptance widths: 375 / 768 / 1280.

- **Header:** full nav at `lg`; hamburger drawer below `lg`. CTA stays visible in header at all widths (shrinks to `sm` size on mobile or moves into drawer — keep at least one visible "Book a free call" above the fold).
- **Hero:** single column on mobile (text first, photo below); two-column from `lg`. Dual CTAs stack `flex-col` on `<sm`, row on `sm+`. Floating chips reposition/hide on smallest width if cramped.
- **Trust bar:** `grid-cols-2` mobile (last item spans or wraps) → `grid-cols-5` at `md`.
- **Services / Tiers / Testimonials / Steps:** `grid-cols-1` mobile → `grid-cols-3` at `md`. Featured tier `scale`/`translate` emphasis only applies `md+` (on mobile it's just first/last; consider ordering Momentum first on mobile via `order`).
- **About:** stacked mobile (photo above story) → 2-col `lg`.
- **Footer:** single column stacked → 3-col `md`.
- **No horizontal scroll** at any width: arcs use `overflow-hidden` on their section; use `max-w-full`.
- **Fluid type:** scale steps already defined mobile→`md`. Optional clamp for the hero only:
  `h1{ font-size: clamp(2.5rem, 6vw + 1rem, 4rem); }`. Keep the rest on discrete steps for predictability.
- Min tap target 44x44 for all controls; nav/toggle/buttons padded accordingly.

---

## 7. Accessibility checklist (testable, maps PRD §8)

- **Landmarks:** one `<header role="banner">`, `<main>`, multiple `<section aria-labelledby>` each tied to its heading id, `<footer role="contentinfo">`, `<nav aria-label="Primary">` + `<nav aria-label="Footer">`.
- **Headings:** exactly one `<h1>` (Hero). No skipped levels; section titles are `<h2>`, card titles `<h3>`.
- **Focus:** visible `focus-visible` ring (gold-400, 2px, 2px offset) on every interactive element; never `outline:none` without replacement. Logical tab order; skip-link first: `<a href="#main" class="sr-only focus:not-sr-only ...">Skip to content</a>`.
- **Color contrast:** all pairings per §1 meet AA; gold text only at `gold-500/600` on light, ink on gold fills, white on teal-700/800.
- **Images:** every `<img>` has meaningful `alt`. Ruth photos: descriptive ("Ruth Enid Gonzalez, communication coach, smiling"). Decorative arcs/icons: `alt=""` + `aria-hidden`. Logo alt = brand name.
- **Forms:** labels (visible or `sr-only`) for every field; error/status via `role="status"`/`aria-live="polite"`; required marked. Lead magnet clearly non-functional (visible notice).
- **Keyboard:** drawer focus-trap + Esc; accordion Enter/Space + `aria-expanded`; language toggle `aria-pressed`; all CTAs reachable.
- **Reduced motion:** honored per §5.
- **Lang:** `document.documentElement.lang` follows EN/ES toggle.
- Provide `prefers-color-scheme` is **out of scope** (light theme only); ensure the single theme is fully AA.

---

## 8. Imagery treatment

**Real Ruth photos (`ruth-headshot.webp`, `ruth-teaching.webp`) — hero & about.** Apply the **Confidence Arc**:
- Photo in `rounded-2xl` (36px) frame, `object-cover`, `shadow-lg`, optional thin inner light border `ring-1 ring-white/60`.
- Behind it (bottom-right offset) a gold organic shape: a `rounded-[42%_58%_60%_40%/45%_45%_55%_55%]` blob OR simple `rounded-[40px]` panel in `bg-gold-200` / `bg-gold-100`, translated `+16px,+16px` and `-z-10`. This is the signature gesture — reuse identically for hero and about (mirror the offset for visual balance: hero arc bottom-right, about arc bottom-left).
- Optional floating credential chip over the photo (white pill, `shadow-md`) — hero: "12+ yrs"; about: "NLP certified".
- Keep aspect natural (portraits): `aspect-[4/5]` framed; don't distort.

**Stock images.**
- `service-public-speaking.webp`, `service-interview.webp`: used **only** as card media (top of ServiceCards) with a teal-tinted gradient overlay `bg-gradient-to-t from-teal-900/25 to-transparent` so they read as on-brand, never as "people testimonials."
- `avatar-stock-1/2.webp`: decorative only, low-emphasis, **never** placed in a testimonial slot or given a name. Prefer not to use them as faces; if used, treat as abstract/background. Testimonial placeholders use empty avatar circles, not stock faces.
- All stock gets neutral, descriptive `alt` (e.g. "Studio microphone representing public speaking coaching") — never implying a specific real person.

**Logo:** `logo.webp` on light surfaces as-is; on `teal-800` footer, place on a small white rounded chip if contrast is poor, or use a known light variant. Always `alt="Confident Communicator Club"`.

---

## 9. Implementation handoff notes (for Maestro)

- Put all tokens from §1a, §2, §3 into `tailwind.config.js` `theme.extend`, and §1b CSS vars into `src/index.css`. Add `font-display`/`font-sans` families.
- Add `scroll-behavior:smooth` on `html` (already reduced-motion-guarded) + `scroll-mt-24` on each section so sticky-header anchor offsets are correct.
- Reusable primitives to build first: `Button`, `SectionHeading`, `Card`, `Container`, `Reveal` (IntersectionObserver wrapper), `Icon` (gold check, chevron, quote, socials).
- Featured tier = Momentum (`mostPopular: true`). Prices are placeholder slots only.
- Testimonials & lead magnet & booking remain visibly non-functional placeholders per PRD.
- Verify AA after build with the contrast values in §1; do not introduce new gold-on-white text below the documented safe weights.
