import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { FaqItem } from '../components/FaqItem';
import { Reveal } from '../components/Reveal';

export function Faq() {
  const { t } = useLanguage();

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-anchor bg-white py-16 md:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={t.faq.eyebrow}
          title={t.faq.title}
          titleId="faq-title"
          align="left"
          className="mb-8 md:mb-10"
        />
        <Reveal>
          <div className="max-w-3xl divide-y divide-line border-y border-line">
            {t.faq.items.map((item) => (
              <FaqItem key={item.q} question={item.q} answer={item.a} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
