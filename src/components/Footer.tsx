import { useLanguage } from '../i18n/LanguageProvider';
import { NAV_ITEMS, SOCIALS, CONTACT_EMAIL } from '../lib/constants';
import { Container } from './Container';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './Icon';

export function Footer() {
  const { t } = useLanguage();

  const socials = [
    { href: SOCIALS.facebook, label: t.footer.facebook, Icon: FacebookIcon },
    { href: SOCIALS.instagram, label: t.footer.instagram, Icon: InstagramIcon },
    { href: SOCIALS.linkedin, label: t.footer.linkedin, Icon: LinkedinIcon },
  ];

  return (
    <footer role="contentinfo" className="bg-teal-800 pb-8 pt-16 text-teal-50">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand + socials */}
          <div>
            <span className="inline-flex items-center gap-2 rounded-md bg-white/95 px-3 py-2">
              <img
                src="/images/logo.webp"
                alt={t.footer.logoAlt}
                className="h-9 w-auto"
                width={36}
                height={36}
              />
              <span className="font-display text-base font-semibold text-teal-800">
                Confident Communicator Club
              </span>
            </span>
            <p className="mt-4 max-w-[40ch] text-sm text-teal-100/80">{t.footer.promise}</p>
            <div className="mt-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-teal-100/70">
                {t.footer.followTitle}
              </p>
              <ul className="flex items-center gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-gold-400 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-teal-800"
                    >
                      <Icon width={20} height={20} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Nav */}
          <nav aria-label="Footer">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-teal-100/70">
              {t.footer.navTitle}
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-sm text-teal-50/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
                  >
                    {t.nav[item.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-teal-100/70">
              {t.footer.contactTitle}
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-sm text-teal-50/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 rounded"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-4 text-sm text-teal-100/80">{t.footer.languageNote}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-sm text-teal-100/70 sm:flex-row">
          <p>{t.footer.rights}</p>
          <p>{t.footer.builtNote}</p>
        </div>
      </Container>
    </footer>
  );
}
