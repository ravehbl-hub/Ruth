import { useLanguage } from '../i18n/LanguageProvider';
import { Container } from '../components/Container';
import { PhotoArc } from '../components/PhotoArc';
import { Reveal } from '../components/Reveal';

export function About() {
  const { t } = useLanguage();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="section-anchor bg-cloud py-16 md:py-24 lg:py-28"
    >
      <Container>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <PhotoArc
              src="/images/ruth-teaching.webp"
              alt={t.about.photoAlt}
              chipLabel={t.about.chip}
              offset="left"
              // Source is 547x1155 — far taller than 4:5, so anchor the crop to keep her head in frame.
              focus="top"
            />
          </Reveal>
          <Reveal delay={70}>
            <p className="eyebrow mb-3">{t.about.eyebrow}</p>
            <h2
              id="about-title"
              className="text-[1.75rem] font-display font-semibold leading-[1.2] tracking-[-0.01em] text-teal-700 md:text-[2.375rem] md:leading-[1.16]"
            >
              {t.about.title}
            </h2>
            <p className="mt-5 max-w-[68ch] text-base leading-relaxed text-slate md:text-[1.0625rem]">
              {t.about.body}
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
