import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { TestimonialPlaceholder } from '../components/TestimonialPlaceholder';
import { Reveal } from '../components/Reveal';

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section
      aria-labelledby="testimonials-title"
      className="section-anchor bg-cloud py-16 md:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={t.testimonials.eyebrow}
          title={t.testimonials.title}
          intro={t.testimonials.intro}
          titleId="testimonials-title"
          className="mb-10 md:mb-14"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {[0, 1, 2].map((i) => (
            <Reveal key={i} delay={i * 70}>
              <TestimonialPlaceholder />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
