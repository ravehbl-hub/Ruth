import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceCard } from '../components/ServiceCard';
import { Reveal } from '../components/Reveal';
import { MicIcon, GlobeIcon, BriefcaseIcon } from '../components/Icon';

export function Services() {
  const { t } = useLanguage();
  const { items } = t.services;

  const cards = [
    {
      icon: <MicIcon width={22} height={22} />,
      data: items.publicSpeaking,
      image: '/images/service-public-speaking.webp',
      href: '/services/public-speaking',
    },
    {
      icon: <GlobeIcon width={22} height={22} />,
      data: items.cultural,
      image: '/images/service-cultural.webp',
      href: '/services/cultural-adaptation',
    },
    {
      icon: <BriefcaseIcon width={22} height={22} />,
      data: items.interview,
      image: '/images/service-interview.webp',
      href: '/services/interview-success',
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="section-anchor bg-white py-16 md:py-24 lg:py-28"
    >
      <Container>
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          intro={t.services.intro}
          titleId="services-title"
          className="mb-10 md:mb-14"
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {cards.map((card, i) => (
            <Reveal key={card.data.title} delay={i * 70}>
              <ServiceCard
                icon={card.icon}
                title={card.data.title}
                blurb={card.data.blurb}
                features={card.data.features}
                image={card.image}
                imageAlt={card.data.imageAlt}
                href={card.href}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
