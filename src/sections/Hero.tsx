import { useLanguage } from '../i18n/LanguageProvider';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { PhotoArc } from '../components/PhotoArc';
import { CheckIcon } from '../components/Icon';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="section-anchor relative overflow-hidden bg-white pb-16 pt-28 md:pb-24 md:pt-36"
    >
      {/* Confidence Arc background flourishes */}
      <div
        aria-hidden
        className="pointer-events-none absolute end-[-10%] top-10 -z-10 aspect-square w-[60%] rounded-full bg-gold-100 opacity-70 blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute start-[-12%] top-[-6%] -z-10 aspect-square w-[40%] rounded-full bg-teal-50 opacity-70 blur-2xl"
      />

      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* `contents` on mobile lets the two halves of the text column order themselves
              around the photo (title above, the rest below); on lg it is one column again. */}
          <div className="contents lg:block">
            <div className="order-1">
              <p className="eyebrow mb-4 hidden lg:block">{t.hero.eyebrow}</p>
              <h1
                id="hero-title"
                className="font-display font-semibold tracking-[-0.02em] text-ink"
                style={{ fontSize: 'clamp(2.5rem, 6vw + 1rem, 4rem)', lineHeight: 1.08 }}
              >
                {t.hero.title}
              </h1>
            </div>
            <div className="order-3">
              <p className="eyebrow mb-4 lg:hidden">{t.hero.eyebrow}</p>
              <p className="max-w-[52ch] text-lg leading-relaxed text-slate md:text-xl lg:mt-5">
                {t.hero.subhead}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button as="a" href="/contact">
                  {t.hero.bookCall}
                </Button>
                <Button as="a" href="/#lead-magnet" variant="ghost">
                  {t.hero.getGuide}
                </Button>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                <CheckIcon className="text-gold-500" width={18} height={18} />
                {t.hero.microcopy}
              </p>
            </div>
          </div>

          <div className="order-2 lg:order-last">
            <PhotoArc
              src="/images/ruth-headshot.webp"
              alt={t.hero.photoAlt}
              chipLabel={t.hero.chip}
              offset="right"
              // Source is 1200x1970 — its own ratio, so the whole headshot shows uncropped.
              ratio="aspect-[1200/1970]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
