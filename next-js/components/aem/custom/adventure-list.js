import Link from 'next/link';
import aemHeadlessClient from '../../../lib/aem-headless-client';

/**
 * React renderer for custom AEM component: Adventure List
 * Resource type: wknd-next/components/adventurelist
 *
 * This is a Content Fragment-backed component. The AEM dialog stores
 * filter/display config, and the actual adventure data comes from
 * GraphQL Content Fragment queries resolved in getServerSideProps.
 *
 * Expected model props from Sling Model JSON export:
 *   - activityFilter {string} - filter adventures by activity type (e.g. "Surfing")
 *   - maxItems {number} - max number of adventures to display
 *
 * Expected cfData (injected by page renderer from GraphQL):
 *   - Array of adventure Content Fragment items with: slug, title, activity,
 *     price, tripLength, primaryImage { _path, _dynamicUrl }
 */
const AdventureList = ({ activityFilter, maxItems, cfData }) => {
  const adventures = Array.isArray(cfData) ? cfData : [];

  const filtered = activityFilter
    ? adventures.filter((a) => a.activity === activityFilter)
    : adventures;

  const display = maxItems > 0
    ? filtered.slice(0, maxItems)
    : filtered;

  if (display.length === 0) {
    return (
      <div className="cmp-adventurelist py-8 text-center text-gray-500">
        <p>No adventures found{activityFilter ? ` for "${activityFilter}"` : ''}.</p>
      </div>
    );
  }

  return (
    <div className="cmp-adventurelist py-8">
      {activityFilter && (
        <h3 className="cmp-adventurelist__title text-lg font-medium text-gray-700 mb-4">
          {activityFilter} Adventures
        </h3>
      )}
      <div className="cmp-adventurelist__grid grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8">
        {display.map((adventure) => {
          const imageSrc = adventure.primaryImage?._dynamicUrl || adventure.primaryImage?._path;

          return (
            <Link
              key={adventure.slug}
              href={`/adventures/${adventure.slug}`}
              className="cmp-adventurelist__card group"
            >
              <div className="rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                {imageSrc && (
                  <div className="aspect-w-4 aspect-h-3">
                    <img
                      src={aemHeadlessClient.serveFromAem(imageSrc)}
                      alt={adventure.title}
                      className="cmp-adventurelist__image w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="cmp-adventurelist__body p-4">
                  <h4 className="cmp-adventurelist__card-title text-base font-semibold text-gray-900 group-hover:text-yellow-600 transition-colors">
                    {adventure.title}
                  </h4>
                  <div className="cmp-adventurelist__meta mt-2 flex items-center justify-between text-sm text-gray-500">
                    {adventure.activity && <span>{adventure.activity}</span>}
                    {adventure.price && <span>${adventure.price} USD</span>}
                  </div>
                  {adventure.tripLength && (
                    <p className="cmp-adventurelist__duration mt-1 text-xs text-gray-400">{adventure.tripLength}</p>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AdventureList;
