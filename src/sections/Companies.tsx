import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { COMPANIES } from '../lib/constants';
import { Reveal } from '../components/Reveal';

// Shows the real logo once the file exists at company.logo, and a text wordmark until then.
// The wordmark is deliberately plain type rather than an approximated logo — a redrawn mark
// would misrepresent the company's branding.
function CompanyMark({ name, logo }: { name: string; logo: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="text-balance text-center font-display text-sm font-semibold leading-tight text-slate/80 transition-colors duration-200 hover:text-teal-700 md:text-base">
        {name}
      </span>
    );
  }

  return (
    <img
      src={logo}
      alt={name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="max-h-12 w-auto max-w-[9rem] object-contain opacity-70 grayscale transition duration-200 hover:opacity-100 hover:grayscale-0"
    />
  );
}

export function Companies() {
  const { t } = useLanguage();

  return (
    <section
      id="companies"
      aria-labelledby="companies-title"
      className="section-anchor bg-cloud py-14 md:py-20"
    >
      <Container>
        <Reveal>
          <h2
            id="companies-title"
            className="text-center text-xs font-bold uppercase tracking-[0.14em] text-muted"
          >
            {t.companies.title}
          </h2>

          <ul className="mt-8 grid grid-cols-2 items-center gap-x-8 gap-y-10 sm:grid-cols-4 md:mt-10">
            {COMPANIES.map((company) => (
              <li key={company.name} className="flex h-12 items-center justify-center px-2">
                <CompanyMark name={company.name} logo={company.logo} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
