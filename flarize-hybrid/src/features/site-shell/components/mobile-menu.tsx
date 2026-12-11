'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import { Icon } from '@/ui/icon';
import { isNavGroup, MAIN_NAV } from '../navigation';

const DESKTOP_NAV_QUERY = '(min-width: 1101px)';

const MENU_LINK =
  'flex min-h-11 items-center text-base font-medium text-ink no-underline shadow-[inset_0_-1px_0_var(--color-n200)] aria-[current=page]:font-semibold aria-[current=page]:text-teal';

/** Hamburger button and the drop-down panel it controls (≤1100px). */
export function MobileMenu({ whatsappHref }: { whatsappHref: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as Node;
      if (!menuRef.current?.contains(target) && !buttonRef.current?.contains(target)) setIsOpen(false);
    };
    const desktop = window.matchMedia(DESKTOP_NAV_QUERY);
    const handleViewport = () => desktop.matches && setIsOpen(false);
    document.addEventListener('keydown', handleEscape);
    document.addEventListener('click', handleDocumentClick);
    desktop.addEventListener('change', handleViewport);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('click', handleDocumentClick);
      desktop.removeEventListener('change', handleViewport);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="menu"
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((open) => !open)}
        className="hidden size-11 items-center justify-center rounded-xl border-0 bg-sand p-0 text-ink max-nav:inline-flex"
      >
        <Icon name={isOpen ? 'close' : 'menu'} size={22} />
      </button>
      {/* Positioned against the sticky header, full width under it. */}
      <nav
        ref={menuRef}
        id="menu"
        aria-label="Main menu"
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--spacing-header))] overflow-auto bg-white px-gutter pt-2 pb-4 shadow-dropdown max-md:px-5"
      >
        {MAIN_NAV.map((item) =>
          isNavGroup(item) ? (
            <Fragment key={item.id}>
              <p className="mt-3 text-xs font-semibold tracking-eyebrow text-n600 uppercase">{item.label}</p>
              {item.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={link.isCurrent ? 'page' : undefined}
                  className={MENU_LINK}
                  onClick={close}
                >
                  {link.label}
                </a>
              ))}
            </Fragment>
          ) : (
            <a key={item.href} href={item.href} className={MENU_LINK} onClick={close}>
              {item.label}
            </a>
          ),
        )}
        <a href={whatsappHref} target="_blank" rel="noopener" className={MENU_LINK} onClick={close}>
          WhatsApp us
        </a>
      </nav>
    </>
  );
}
