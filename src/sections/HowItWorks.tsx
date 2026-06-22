import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { StepCard } from '../components/StepCard';
import { Reveal } from '../components/Reveal';

export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section
      id="how"
      aria-labelledby="how-title"
      className="section-anchor bg-white py-16 md:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={t.how.eyebrow}
          title={t.how.title}
          intro={t.how.intro}
          titleId="how-title"
          className="mb-10 md:mb-14"
        />
        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {/* dashed connector behind the medallions (desktop only) */}
          <div
            aria-hidden
            className="absolute inset-x-[16%] top-12 -z-10 hidden border-t-2 border-dashed border-gold-200 md:block"
          />
          {t.how.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 70}>
              <StepCard number={i + 1} title={step.title} blurb={step.blurb} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
