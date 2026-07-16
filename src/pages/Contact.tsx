import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { ContactForm } from '../components/ContactForm';

export function Contact() {
  const { t } = useLanguage();

  return (
    <section aria-labelledby="contact-title" className="bg-cloud py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl">
          <p className="eyebrow mb-3">{t.contact.eyebrow}</p>
          <h1
            id="contact-title"
            className="text-[2rem] font-display font-semibold leading-[1.15] text-ink md:text-[2.75rem]"
          >
            {t.contact.title}
          </h1>
          <p className="mt-4 text-lg text-slate">{t.contact.blurb}</p>

          <div className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm md:p-8">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
