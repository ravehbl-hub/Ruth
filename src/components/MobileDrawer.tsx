import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useLanguage } from '../i18n/LanguageProvider';
import { SECONDARY_NAV_ITEMS, BOOKING_URL } from '../lib/constants';
import { Button } from './Button';
import { LanguageToggle } from './LanguageToggle';
import { CloseIcon } from './Icon';

export function MobileDrawer({
  open,
  onClose,
  returnFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement>;
}) {
  const { t } = useLanguage();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  // Focus is only restored to the hamburger for keyboard users. Restoring it for pointer users
  // leaves the trigger focused, so their next Space keypress re-opens the menu instead of
  // scrolling the page.
  const usedKeyboard = useRef(false);
  // Kept in a ref so a new onClose identity (Header re-renders on every scroll) doesn't re-run
  // the effect below and thrash focus / the body scroll lock.
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  // Lock body scroll, focus first control, Esc + basic focus trap.
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();
    usedKeyboard.current = false;

    const markKeyboard = () => {
      usedKeyboard.current = true;
    };
    const markPointer = () => {
      usedKeyboard.current = false;
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'Tab' && panelRef.current) {
        const focusables = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('keydown', markKeyboard, true);
    document.addEventListener('pointerdown', markPointer, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('keydown', markKeyboard, true);
      document.removeEventListener('pointerdown', markPointer, true);
      const active = document.activeElement as HTMLElement | null;
      if (usedKeyboard.current) {
        returnFocusRef.current?.focus();
      } else if (active && panelRef.current?.contains(active)) {
        // Pointer user: don't strand focus on a control that just slid off-screen, and don't park
        // it on the trigger either — either one swallows the next Space keypress.
        active.blur();
      }
    };
  }, [open, returnFocusRef]);

  // Portalled to <body>: the header picks up `backdrop-blur` once scrolled, and a backdrop-filter
  // creates a containing block for fixed descendants — which shrinks this overlay from the
  // viewport down to the header's own 80px-tall box.
  return createPortal(
    <div
      className={`fixed inset-0 z-50 lg:hidden ${open ? '' : 'pointer-events-none'}`}
      aria-hidden={!open}
    >
      {/* Overlay */}
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity duration-200 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      {/* Panel */}
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.primaryNav}
        id="mobile-drawer"
        className={`absolute end-0 top-0 flex h-full w-[84%] max-w-sm flex-col gap-2 bg-white p-6 shadow-xl transition-transform duration-300 ease-out ${
          // ltr:/rtl: are mutually exclusive. Pairing bare `translate-x-full` with an rtl: override
          // instead would leave two zero-specificity :where() rules tied, decided only by CSS
          // source order — which flips between builds and leaves the panel on screen in RTL.
          open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <img
            src="/images/logo.webp"
            alt={t.footer.logoAlt}
            className="h-9 w-auto"
            width={36}
            height={36}
          />
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={t.nav.closeMenu}
            className="grid h-11 w-11 place-items-center rounded-pill text-teal-700 hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
          >
            <CloseIcon width={24} height={24} />
          </button>
        </div>

        <nav aria-label={t.nav.primaryNav} className="flex flex-col">
          {SECONDARY_NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`/#${item.id}`}
              onClick={onClose}
              className="border-b border-line py-3 font-display text-lg text-ink hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400"
            >
              {t.nav[item.key]}
            </a>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4 pt-6">
          <LanguageToggle />
          <Button as="a" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="w-full" onClick={onClose}>
            {t.nav.bookCall}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
