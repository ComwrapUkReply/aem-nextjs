import Link from 'next/link';

/**
 * React renderer for AEM Core Component: Navigation (V1)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Navigation
 *
 * Expected model props:
 *   - items {Array} - tree of { title, url, active, current, level, children[] }
 *   - id {string} - optional DOM id
 */

/** Recursively renders navigation items and their children */
const NavItems = ({ items, depth = 0 }) => {
  const navItems = Array.isArray(items) ? items : [];

  if (navItems.length === 0) {
    return null;
  }

  const depthClass = depth === 0
    ? 'cmp-navigation__group'
    : 'cmp-navigation__group cmp-navigation__group--depth-1';

  return (
    <ul className={depthClass}>
      {navItems.map((item, index) => {
        const isActive = item.active || item.current;
        const itemClass = `cmp-navigation__item${isActive ? ' cmp-navigation__item--active' : ''}`;

        return (
          <li key={item.url || index} className={itemClass}>
            <Link
              href={item.url || '#'}
              aria-current={item.current ? 'page' : undefined}
              className="cmp-navigation__item-link"
            >
              {item.title}
            </Link>
            {item.children && item.children.length > 0 && (
              <NavItems items={item.children} depth={depth + 1} />
            )}
          </li>
        );
      })}
    </ul>
  );
};

const AemNavigation = ({ items, id }) => (
  <nav id={id} className="cmp-navigation" aria-label="Site Navigation">
    <NavItems items={items} />
  </nav>
);

export default AemNavigation;
