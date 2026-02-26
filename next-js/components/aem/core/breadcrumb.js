import Link from 'next/link';

/**
 * React renderer for AEM Core Component: Breadcrumb (V2)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Breadcrumb
 *
 * Expected model props:
 *   - items {Array} - array of { title, url, active }
 *   - id {string} - optional DOM id
 */
const AemBreadcrumb = ({ items, id }) => {
  const crumbs = Array.isArray(items) ? items : [];

  if (crumbs.length === 0) {
    return null;
  }

  return (
    <nav id={id} aria-label="Breadcrumb" className="cmp-breadcrumb py-3">
      <ol className="cmp-breadcrumb__list flex items-center space-x-2 text-sm text-gray-500">
        {crumbs.map((crumb, index) => {
          const isLast = index === crumbs.length - 1;
          const isActive = crumb.active || isLast;

          return (
            <li
              key={crumb.url || index}
              className={`cmp-breadcrumb__item ${isActive ? 'cmp-breadcrumb__item--active' : ''} flex items-center`}
            >
              {index > 0 && (
                <svg className="w-4 h-4 mx-1 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              )}
              {isActive ? (
                <span className="cmp-breadcrumb__link font-medium text-gray-900" aria-current="page">
                  {crumb.title}
                </span>
              ) : (
                <Link href={crumb.url || '#'} className="cmp-breadcrumb__link hover:text-yellow-600 transition-colors">
                  {crumb.title}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default AemBreadcrumb;
