import { useLanguage } from '../i18n/LanguageProvider';
import { QuoteIcon } from './Icon';

// Intentionally and obviously empty — NO fake people, NO invented names.
export function TestimonialPlaceholder() {
  const { t } = useLanguage();

  return (
    <article
      aria-label={t.testimonials.ariaLabel}
      className="flex min-h-[220px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-teal-200 bg-cloud/60 p-7 text-center"
    >
      <div className="grid h-12 w-12 place-items-center rounded-full bg-teal-50 text-teal-300">
        <QuoteIcon width={24} height={24} />
      </div>
      <span className="mb-3 mt-4 inline-flex items-center gap-1.5 rounded-pill bg-teal-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-teal-600">
        {t.testimonials.comingSoon}
      </span>
      <p className="max-w-[34ch] italic text-slate">{t.testimonials.placeholderQuote}</p>
      {/* Generic, clearly-placeholder attribution — empty avatar, no stock face, no name */}
      <div className="mt-5 flex items-center gap-3">
        <div aria-hidden className="h-10 w-10 rounded-full bg-teal-100" />
        <div aria-hidden className="flex flex-col gap-1.5">
          <span className="block h-2.5 w-24 rounded bg-line" />
          <span className="block h-2 w-16 rounded bg-line" />
        </div>
      </div>
    </article>
  );
}
