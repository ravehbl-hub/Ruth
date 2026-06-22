import { useLanguage } from '../i18n/LanguageProvider';
import { BOOKING_URL } from '../lib/constants';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';

// NOTE: This links out to the existing calendar page in a new tab.
// Replaceable with an inline Calendly embed when a final scheduling URL is confirmed (Phase 2).
export function Booking() {
  const { t } = useLanguage();

  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="section-anchor relative overflow-hidden bg-teal-700 py-16 text-white md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-[-8%] bottom-[-30%] -z-0 aspect-square w-[40%] rounded-full bg-gold-400/15 blur-2xl"
      />
      <Container>
        <Reveal>
          <div className="relative mx-auto flex max-w-2xl flex-col items-center text-center">
            <p className="eyebrow mb-3 text-gold-300">{t.booking.eyebrow}</p>
            <h2
              id="booking-title"
              className="text-[1.75rem] font-display font-semibold leading-[1.2] text-white md:text-[2.375rem]"
            >
              {t.booking.title}
            </h2>
            <p className="mt-4 text-lg text-teal-50/90">{t.booking.blurb}</p>
            <div className="mt-8">
              <Button
                as="a"
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-visible:ring-white"
              >
                {t.booking.cta}
              </Button>
            </div>
            <p className="mt-4 text-xs text-teal-100/70">{t.booking.note}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
