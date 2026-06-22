import { useLanguage } from '../i18n/LanguageProvider';
import { BOOKING_URL } from '../lib/constants';
import { Button } from './Button';
import { CheckIcon } from './Icon';

export function PricingCard({
  name,
  positioning,
  whoFor,
  includes,
  featured = false,
}: {
  name: string;
  positioning: string;
  whoFor: string;
  includes: string[];
  featured?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <article
      className={`relative flex flex-col rounded-xl bg-white p-6 md:p-8 ${
        featured
          ? 'border-2 border-teal-700 shadow-xl md:-translate-y-1 md:scale-[1.03]'
          : 'border border-line shadow-sm'
      }`}
    >
      {featured ? (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-pill bg-gold-400 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink shadow-sm">
          {t.pricing.mostPopular}
        </span>
      ) : null}

      <h3 className="text-[1.375rem] font-display font-semibold text-ink md:text-[1.625rem]">
        {name}
      </h3>
      <p className="mt-1 text-sm text-muted">{positioning}</p>

      {/* Price placeholder — never a fake number */}
      <div className="mt-5 flex items-baseline gap-1">
        <span className="font-display text-4xl text-ink" aria-label={t.pricing.priceAria}>
          {t.pricing.pricePlaceholder}
        </span>
      </div>
      <p className="mt-1 text-xs text-muted">{t.pricing.priceNote}</p>

      <p className="mt-6 text-xs font-bold uppercase tracking-wide text-teal-700">
        {t.pricing.whoFor}
      </p>
      <p className="mt-1 text-sm text-slate">{whoFor}</p>

      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-teal-700">
        {t.pricing.includes}
      </p>
      <ul className="mt-2 space-y-2.5 text-sm">
        {includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-slate">
            <CheckIcon className="mt-0.5 shrink-0 text-gold-500" width={18} height={18} />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-7">
        <Button
          as="a"
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          variant={featured ? 'primary' : 'secondary'}
          className="w-full"
        >
          {t.pricing.cta}
        </Button>
      </div>
    </article>
  );
}
