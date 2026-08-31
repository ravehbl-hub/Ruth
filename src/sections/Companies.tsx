import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { COMPANIES } from '../lib/constants';
import { Reveal } from '../components/Reveal';

// Official logo above the company name. If a logo file is missing the name alone still
// renders, so a broken asset degrades to plain type rather than a broken image.
function CompanyMark({ name, logo }: { name: string; logo: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className="group flex flex-col items-center gap-3">
      {!failed ? (
        <img
          src={logo}
          alt=""
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-10 w-auto max-w-[8rem] object-contain opacity-70 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0 md:h-12"
        />
      ) : null}
      <span className="text-balance text-center font-display text-sm font-semibold leading-tight text-slate/80 transition-colors duration-200 group-hover:text-teal-700 md:text-base">
        {name}
      </span>
    </span>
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
              <li key={company.name} className="flex items-start justify-center px-2">
                <CompanyMark name={company.name} logo={company.logo} />
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
