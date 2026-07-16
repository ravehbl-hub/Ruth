import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';

export function TrustBar() {
  const { t } = useLanguage();
  const stats = [
    t.trust.years,
    t.trust.nlp,
    t.trust.languages,
    t.trust.interpreter,
    t.trust.cq,
  ];

  return (
    <section aria-label={t.trust.regionLabel} className="bg-teal-700 py-12 text-white md:py-14">
      <Container>
        <dl className="grid grid-cols-2 gap-6 md:grid-cols-5 md:divide-x md:divide-white/10">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex min-w-0 flex-col items-center gap-1 px-2 text-center ${
                i === stats.length - 1 ? 'col-span-2 md:col-span-1' : ''
              }`}
            >
              <dt className="sr-only">{stat.label}</dt>
              {/* Values range from "3" to "Simultaneous" — fluid size keeps the longest on one line. */}
              <dd className="whitespace-nowrap font-display text-[clamp(0.95rem,2vw,1.875rem)] font-semibold leading-tight text-gold-300">
                {stat.value}
              </dd>
              <p className="text-sm text-teal-50/90">{stat.label}</p>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
