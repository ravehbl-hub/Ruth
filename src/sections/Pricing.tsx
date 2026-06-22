import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { PricingCard } from '../components/PricingCard';
import { Reveal } from '../components/Reveal';

export function Pricing() {
  const { t } = useLanguage();
  const { tiers } = t.pricing;

  const order = [
    { data: tiers.spark, featured: false },
    { data: tiers.momentum, featured: true },
    { data: tiers.immersion, featured: false },
  ];

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="section-anchor bg-cloud py-16 md:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={t.pricing.eyebrow}
          title={t.pricing.title}
          intro={t.pricing.intro}
          titleId="pricing-title"
          className="mb-10 md:mb-14"
        />
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3 md:gap-8">
          {order.map((tier, i) => (
            <Reveal key={tier.data.name} delay={i * 70} className="flex">
              <div className="flex w-full">
                <PricingCard
                  name={tier.data.name}
                  positioning={tier.data.positioning}
                  whoFor={tier.data.whoFor}
                  includes={tier.data.includes}
                  featured={tier.featured}
                />
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
