'use client';

import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { cn } from '@/shared/lib/cn';
import { Icon } from '@/ui/icon';
import type { NavGroup } from '../navigation';
import { NAV_LINK_CLASS } from './nav-link-class';

const canHover = () => window.matchMedia('(hover: hover)').matches;

/** Header menu that opens on hover (pointer devices) and on click/Enter (everyone). */
export function NavDropdown({ group }: { group: NavGroup }) {
  const [isOpen, setIsOpen] = useState(false);
  const itemRef = useRef<HTMLLIElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  // A hover already opened it: the click that follows confirms rather than closes.
  const openedByHover = useRef(false);
  const menuId = `dd-${group.id}`;

  useEffect(() => {
    if (!isOpen) return;
    const handleDocumentClick = (event: MouseEvent) => {
      if (!itemRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  const handleClick = () => {
    const willOpen = openedByHover.current || !isOpen;
    openedByHover.current = false;
    setIsOpen(willOpen);
    if (willOpen && buttonRef.current?.matches(':focus-visible')) {
      requestAnimationFrame(() => menuRef.current?.querySelector('a')?.focus());
    }
  };

  const handleMenuKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const links = Array.from(menuRef.current?.querySelectorAll('a') ?? []);
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    links[(current + step + links.length) % links.length]?.focus();
  };

  return (
    <li
      ref={itemRef}
      className="relative"
      onMouseEnter={() => {
        if (!canHover() || isOpen) return;
        openedByHover.current = true;
        setIsOpen(true);
      }}
      onMouseLeave={() => {
        if (!canHover()) return;
        openedByHover.current = false;
        setIsOpen(false);
      }}
      onBlur={(event) => {
        if (!itemRef.current?.contains(event.relatedTarget as Node | null)) setIsOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={handleClick}
        className={cn(
          NAV_LINK_CLASS,
          'group border-0 bg-transparent p-0',
          group.isActive &&
            'relative font-bold text-ink after:absolute after:right-6 after:bottom-1.5 after:left-0 after:h-[1.5px] after:rounded-[1px] after:bg-yellow',
        )}
      >
        {group.label}
        <Icon
          name="chevron-down"
          size={20}
          className="transition-transform duration-200 ease-standard group-aria-expanded:rotate-180"
        />
      </button>
      <ul
        ref={menuRef}
        id={menuId}
        hidden={!isOpen}
        onKeyDown={handleMenuKeyDown}
        className="absolute top-[calc(100%+6px)] -left-3 z-60 min-w-60 rounded-xl bg-white py-2 shadow-dropdown"
      >
        {group.links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-current={link.isCurrent ? 'page' : undefined}
              className="flex min-h-10 items-center px-5 text-sm whitespace-nowrap text-n600 no-underline hover:bg-sand hover:text-ink focus-visible:bg-sand focus-visible:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-ink"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </li>
  );
}
