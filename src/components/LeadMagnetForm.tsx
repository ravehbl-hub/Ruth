import { useId, useState, type FormEvent } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { Button } from './Button';

// PLACEHOLDER ACTION: onSubmit only prevents default and shows a friendly notice.
// No real subscription / ESP integration (deferred to Phase 2). Do not wire to a list silently.
export function LeadMagnetForm() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const uid = useId();
  const noteId = `lead-note-${uid}`;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      aria-label={t.leadMagnet.title}
      onSubmit={handleSubmit}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label htmlFor={`email-${uid}`} className="sr-only">
        {t.leadMagnet.emailLabel}
      </label>
      <input
        id={`email-${uid}`}
        type="email"
        required
        placeholder={t.leadMagnet.emailPlaceholder}
        aria-describedby={noteId}
        className="flex-1 rounded-md border border-transparent bg-white px-4 py-3.5 text-ink placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
      />
      <Button type="submit" variant="primary">
        {t.leadMagnet.submit}
      </Button>
      <p id={noteId} className="basis-full text-xs text-teal-100/80">
        {t.leadMagnet.placeholderNote}
      </p>
      {submitted ? (
        <p
          role="status"
          aria-live="polite"
          className="basis-full rounded-md bg-white/15 px-4 py-2 text-sm text-white sm:order-last"
        >
          {t.leadMagnet.success}
        </p>
      ) : null}
    </form>
  );
}
