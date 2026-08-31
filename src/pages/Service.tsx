import { Navigate, useParams } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageProvider';
import { SERVICE_PAGES } from '../lib/constants';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { MicIcon, GlobeIcon, BriefcaseIcon, CheckIcon } from '../components/Icon';

const ICONS = {
  publicSpeaking: MicIcon,
  cultural: GlobeIcon,
  interview: BriefcaseIcon,
} as const;

export function Service() {
  const { t } = useLanguage();
  const { slug } = useParams();

  const page = SERVICE_PAGES.find((p) => p.slug === slug);
  if (!page) return <Navigate to="/" replace />;

  const item = t.services.items[page.key];
  const { detail } = t.services;
  const Icon = ICONS[page.key];

  return (
    <>
      {/* Hero */}
      <section aria-labelledby="service-title" className="bg-cloud py-14 md:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <a
                href="/#services"
                className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-teal-700 underline-offset-4 hover:text-teal-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 rounded"
              >
                {detail.back}
              </a>
              <p className="eyebrow mb-3 inline-flex items-center before:me-2 before:inline-block before:h-px before:w-6 before:bg-gold-400 before:align-middle">
                {detail.eyebrow}
              </p>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-md bg-gold-50 text-gold-500">
                <Icon width={24} height={24} />
              </div>
              <h1
                id="service-title"
                className="text-[2rem] font-display font-semibold leading-[1.15] text-ink md:text-[2.75rem]"
              >
                {item.title}
              </h1>
              <p className="mt-4 text-lg text-slate">{item.blurb}</p>
              <Button
                as="a"
                href="/contact"
                className="mt-8"
              >
                {detail.cta}
              </Button>
            </div>
            <Reveal>
              <div className="relative overflow-hidden rounded-2xl border border-line shadow-md">
                <img
                  src={page.image}
                  alt={item.imageAlt}
                  className="aspect-[16/11] w-full object-cover"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-teal-900/25 to-transparent"
                />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Program sections — features[i] expanded by descriptions[i] */}
      <section aria-labelledby="service-inside" className="bg-white py-16 md:py-24">
        <Container>
          <h2
            id="service-inside"
            className="mb-10 text-[1.75rem] font-display font-semibold leading-[1.2] text-teal-700 md:mb-14 md:text-[2.375rem]"
          >
            {detail.whatsInside}
          </h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {item.features.map((feature, i) => (
              <Reveal key={feature} delay={(i % 2) * 70}>
                <article className="flex h-full flex-col rounded-xl border border-line bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg md:p-7">
                  <div className="mb-4 grid h-11 w-11 place-items-center rounded-md bg-gold-50 text-gold-500">
                    <CheckIcon width={22} height={22} />
                  </div>
                  <h3 className="text-xl font-display font-semibold leading-tight text-ink md:text-[1.375rem]">
                    {feature}
                  </h3>
                  <p className="mt-3 text-slate">{item.descriptions[i]}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section aria-labelledby="service-cta" className="bg-teal-700 py-16 md:py-20">
        <Container>
          <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2
              id="service-cta"
              className="text-[1.75rem] font-display font-semibold leading-[1.2] text-white md:text-[2.375rem]"
            >
              {detail.ctaTitle}
            </h2>
            <p className="mt-4 text-lg text-teal-50/90">{detail.ctaBody}</p>
            <Button
              as="a"
              href="/contact"
              className="mt-8"
            >
              {detail.cta}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
