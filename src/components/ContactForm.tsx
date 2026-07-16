import { useId, useState, type FormEvent } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { CONTACT_EMAIL } from '../lib/constants';
import { Button } from './Button';

// NO BACKEND: submitting opens the visitor's own mail client with the details pre-filled.
// Nothing is transmitted or stored by this site. Swap `buildMailto` for a POST when an
// endpoint exists — the field shape below is what a form service would receive.
type Field = 'firstName' | 'lastName' | 'profession' | 'role' | 'email' | 'mobile';

const FIELDS: { name: Field; type: string; autoComplete: string; required: boolean }[] = [
  { name: 'firstName', type: 'text', autoComplete: 'given-name', required: true },
  { name: 'lastName', type: 'text', autoComplete: 'family-name', required: true },
  { name: 'profession', type: 'text', autoComplete: 'organization-title', required: false },
  { name: 'role', type: 'text', autoComplete: 'organization', required: false },
  { name: 'email', type: 'email', autoComplete: 'email', required: true },
  { name: 'mobile', type: 'tel', autoComplete: 'tel', required: false },
];

const EMPTY: Record<Field, string> = {
  firstName: '',
  lastName: '',
  profession: '',
  role: '',
  email: '',
  mobile: '',
};

export function ContactForm() {
  const { t } = useLanguage();
  const [values, setValues] = useState<Record<Field, string>>(EMPTY);
  const [sent, setSent] = useState(false);
  const uid = useId();

  function buildMailto(v: Record<Field, string>) {
    const l = t.contact.fields;
    const lines = [
      `${l.firstName}: ${v.firstName}`,
      `${l.lastName}: ${v.lastName}`,
      `${l.profession}: ${v.profession || '—'}`,
      `${l.role}: ${v.role || '—'}`,
      `${l.email}: ${v.email}`,
      `${l.mobile}: ${v.mobile || '—'}`,
    ].join('\n');
    const subject = `${t.contact.mailSubject} — ${v.firstName} ${v.lastName}`.trim();
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      `${t.contact.mailIntro}\n\n${lines}\n`,
    )}`;
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    window.location.href = buildMailto(values);
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} aria-label={t.contact.title} className="grid gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {FIELDS.map((f) => {
          const id = `${f.name}-${uid}`;
          return (
            <div key={f.name} className={f.name === 'email' ? 'sm:col-span-2' : ''}>
              <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
                {t.contact.fields[f.name]}
                {f.required ? (
                  <span className="text-gold-500" aria-hidden>
                    {' *'}
                  </span>
                ) : (
                  <span className="text-muted"> {t.contact.optional}</span>
                )}
              </label>
              <input
                id={id}
                name={f.name}
                type={f.type}
                required={f.required}
                autoComplete={f.autoComplete}
                value={values[f.name]}
                onChange={(e) => setValues((prev) => ({ ...prev, [f.name]: e.target.value }))}
                className="w-full rounded-md border border-line bg-white px-4 py-3 text-ink placeholder:text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
              />
            </div>
          );
        })}
      </div>

      <p className="text-xs text-muted">{t.contact.requiredNote}</p>

      <div>
        <Button type="submit" variant="primary">
          {t.contact.submit}
        </Button>
      </div>

      <p className="text-xs text-muted">{t.contact.mailtoNote}</p>

      {sent ? (
        <p
          role="status"
          aria-live="polite"
          className="rounded-md bg-teal-50 px-4 py-3 text-sm text-teal-800"
        >
          {t.contact.success}
        </p>
      ) : null}
    </form>
  );
}
