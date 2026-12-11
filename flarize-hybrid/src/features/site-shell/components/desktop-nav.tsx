import { isNavGroup, MAIN_NAV } from '../navigation';
import { NAV_LINK_CLASS } from './nav-link-class';
import { NavDropdown } from './nav-dropdown';

export function DesktopNav() {
  return (
    <nav aria-label="Main" className="max-nav:hidden">
      <ul className="flex items-center gap-5">
        {MAIN_NAV.map((item) =>
          isNavGroup(item) ? (
            <NavDropdown key={item.id} group={item} />
          ) : (
            <li key={item.href} className="relative">
              <a href={item.href} className={NAV_LINK_CLASS}>
                {item.label}
              </a>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
