import type { ReactNode } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { BOOKING_URL } from '../lib/constants';
import { CheckIcon, ArrowRightIcon } from './Icon';

export function ServiceCard({
  icon,
  title,
  blurb,
  features,
  image,
  imageAlt,
}: {
  icon: ReactNode;
  title: string;
  blurb: string;
  features: string[];
  image?: string;
  imageAlt?: string;
}) {
  const { t } = useLanguage();

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      {image ? (
        <div className="relative aspect-[16/10] overflow-hidden">
          <img
            src={image}
            alt={imageAlt ?? ''}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-teal-900/25 to-transparent"
          />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="mb-4 grid h-11 w-11 place-items-center rounded-md bg-gold-50 text-gold-500">
          {icon}
        </div>
        <h3 className="text-[1.375rem] font-display font-semibold leading-tight text-ink md:text-[1.625rem]">
          {title}
        </h3>
        <p className="mt-2 text-slate">{blurb}</p>
        <ul className="mt-4 space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm text-slate">
              <CheckIcon className="mt-0.5 shrink-0 text-gold-500" width={18} height={18} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link mt-6 inline-flex items-center gap-1 self-start font-semibold text-teal-700 underline-offset-4 hover:text-teal-800 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 rounded"
        >
          {t.services.explore}
          <ArrowRightIcon
            width={18}
            height={18}
            className="transition-transform group-hover/link:translate-x-0.5"
          />
        </a>
      </div>
    </article>
  );
}
