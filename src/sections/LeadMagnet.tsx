import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';

export function LeadMagnet() {
  const { t } = useLanguage();

  return (
    <section
      id="lead-magnet"
      aria-labelledby="lead-title"
      className="section-anchor bg-white py-16 md:py-24 lg:py-28"
    >
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-teal-700 p-8 text-white md:p-12">
            <div
              aria-hidden
              className="pointer-events-none absolute end-[-8%] top-[-30%] aspect-square w-[40%] rounded-full bg-gold-400/20 blur-2xl"
            />
            <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-2">
              <div>
                <p className="eyebrow mb-3 text-gold-300">{t.leadMagnet.eyebrow}</p>
                <h2
                  id="lead-title"
                  className="text-[1.75rem] font-display font-semibold leading-[1.2] text-white md:text-[2.375rem]"
                >
                  {t.leadMagnet.title}
                </h2>
                <p className="mt-4 text-teal-50/90">{t.leadMagnet.blurb}</p>
                <p className="mt-2 text-xs text-teal-100/80">{t.leadMagnet.note}</p>
              </div>
              <div className="lg:justify-self-end">
                <Button as="link" to="/contact" variant="primary">
                  {t.leadMagnet.submit}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
