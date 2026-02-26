import aemHeadlessClient from '../../../lib/aem-headless-client';

/**
 * React renderer for AEM Core Component: Teaser (V1)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Teaser
 *
 * Expected model props:
 *   - title {string} - teaser title
 *   - pretitle {string} - pre-title label
 *   - description {string} - HTML description
 *   - titleType {string} - heading level for title (e.g. "h2")
 *   - imagePath {string} - teaser image path
 *   - linkURL {string} - primary CTA link
 *   - actions {Array} - array of {title, url} CTA actions
 *   - id {string} - optional DOM id
 */
const VALID_HEADING_LEVELS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const AemTeaser = ({
  title,
  pretitle,
  description,
  titleType = 'h2',
  imagePath,
  linkURL,
  actions,
  id,
  appliedCssClassNames,
}) => {
  if (!title && !description && !imagePath) {
    return null;
  }

  const HeadingTag = VALID_HEADING_LEVELS.has(titleType) ? titleType : 'h2';
  const resolvedImage = imagePath ? aemHeadlessClient.serveFromAem(imagePath) : null;
  const ctaActions = Array.isArray(actions) ? actions : [];
  const rawStyleClasses = typeof appliedCssClassNames === 'string' ? appliedCssClassNames : '';
  const styleClasses = rawStyleClasses.trim();
  const rootClasses = ['cmp-teaser'];

  if (styleClasses) {
    rootClasses.push(styleClasses);
  }

  const isCollegeVariant = styleClasses.split(/\s+/).includes('cmp-teaser--college');

  if (isCollegeVariant) {
    return (
      <section id={id} className={rootClasses.join(' ')}>
        <div className="cmp-teaser__column">
          {resolvedImage && (
            <img
              src={resolvedImage}
              alt={title || ''}
              className="cmp-teaser__image"
              loading="lazy"
            />
          )}
        </div>
        <div className="cmp-teaser__column">
          {resolvedImage && (
            <img
              src={resolvedImage}
              alt={title || ''}
              className="cmp-teaser__image"
              loading="lazy"
            />
          )}
        </div>
        <div className="cmp-teaser__column">
          {resolvedImage && (
            <img
              src={resolvedImage}
              alt={title || ''}
              className="cmp-teaser__image"
              loading="lazy"
            />
          )}
          <div className="cmp-teaser__content-wrapper">
            <div className="cmp-teaser__card">
              {pretitle && (
                <div className="cmp-teaser__pretitle">
                  {pretitle}
                </div>
              )}
              {title && (
                <HeadingTag className="cmp-teaser__title">
                  {linkURL ? (
                    <a href={linkURL}>
                      {title}
                    </a>
                  ) : (
                    title
                  )}
                </HeadingTag>
              )}
              {description && (
                <div
                  className="cmp-teaser__description"
                  // Description is authored HTML from AEM.
                  dangerouslySetInnerHTML={{ __html: description }}
                />
              )}
              {ctaActions.length > 0 && (
                <div className="cmp-teaser__actions">
                  {ctaActions.map((action, index) => (
                    <a
                      key={action.url || index}
                      href={action.url}
                    >
                      {action.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div id={id} className={`${rootClasses.join(' ')} rounded-lg shadow-md overflow-hidden`}>
      {resolvedImage && (
        <div className="aspect-w-16 aspect-h-9">
          <img
            src={resolvedImage}
            alt={title || ''}
            className="cmp-teaser__image w-full h-64 object-cover"
            loading="lazy"
          />
        </div>
      )}
      <div className="cmp-teaser__content p-6">
        {pretitle && (
          <span className="cmp-teaser__pretitle text-sm font-medium text-yellow-600 uppercase tracking-wide">
            {pretitle}
          </span>
        )}
        {title && (
          <HeadingTag className="cmp-teaser__title mt-1 text-xl font-semibold text-gray-900">
            {linkURL ? (
              <a href={linkURL} className="hover:text-yellow-600 transition-colors">{title}</a>
            ) : (
              title
            )}
          </HeadingTag>
        )}
        {description && (
          <div
            className="cmp-teaser__description mt-3 text-base text-gray-600 prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        )}
        {ctaActions.length > 0 && (
          <div className="cmp-teaser__action-container mt-4 flex gap-3">
            {ctaActions.map((action, index) => (
              <a
                key={action.url || index}
                href={action.url}
                className="cmp-teaser__action-link inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-white bg-yellow-500 hover:bg-yellow-600 transition-colors"
              >
                {action.title}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AemTeaser;
