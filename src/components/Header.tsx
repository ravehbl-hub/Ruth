import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../i18n/LanguageProvider';
import { NAV_ITEMS, BOOKING_URL } from '../lib/constants';
import { Button } from './Button';
import { Container } from './Container';
import { LanguageToggle } from './LanguageToggle';
import { MobileDrawer } from './MobileDrawer';
import { MenuIcon } from './Icon';

export function Header() {
  const { t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      role="banner"
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled ? 'bg-white/85 shadow-sm backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <Container>
        <div className="flex h-16 items-center justify-between md:h-20">
          <a
            href="#top"
            aria-label={t.nav.home}
            className="flex items-center gap-2 rounded-pill focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
          >
            <img
              src="/images/logo.webp"
              alt={t.footer.logoAlt}
              className="h-9 w-auto md:h-10"
              width={40}
              height={40}
            />
            <span className="hidden font-display text-lg font-semibold text-teal-700 sm:inline">
              Confident Communicator Club
            </span>
          </a>

          <nav aria-label={t.nav.primaryNav} className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm font-medium text-slate transition-colors hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 rounded"
              >
                {t.nav[item.key]}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <LanguageToggle className="hidden sm:inline-flex" />
            <Button
              as="a"
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              className="hidden md:inline-flex"
            >
              {t.nav.bookCall}
            </Button>
            <button
              ref={hamburgerRef}
              type="button"
              className="grid h-11 w-11 place-items-center rounded-pill text-teal-700 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 lg:hidden"
              aria-label={t.nav.openMenu}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon width={24} height={24} />
            </button>
          </div>
        </div>
      </Container>

      <MobileDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        returnFocusRef={hamburgerRef}
      />
    </header>
  );
}
