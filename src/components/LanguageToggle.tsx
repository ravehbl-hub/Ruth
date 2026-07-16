import { useLanguage, type Lang } from '../i18n/LanguageProvider';

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  const option = (value: Lang, label: string) => {
    const active = lang === value;
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={() => setLang(value)}
        className={`min-w-[44px] rounded-pill px-3 py-1.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-1 ${
          active
            ? 'bg-teal-700 text-white shadow-xs'
            : 'text-teal-700 hover:bg-teal-100'
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <div
      role="group"
      aria-label={t.language.groupLabel}
      className={`inline-flex items-center rounded-pill border border-teal-100 bg-teal-50 p-1 ${className}`}
    >
      {option('en', t.language.en)}
      {option('es', t.language.es)}
      {option('he', t.language.he)}
    </div>
  );
}
