import PropTypes from 'prop-types';
import aemHeadlessClient from '../../../lib/aem-headless-client';

/**
 * React renderer for custom AEM component: College Teaser
 * Resource type: wknd-next/components/collegeteaser
 *
 * Uses the same model properties as the Core Teaser:
 *  - title, pretitle, description, imagePath, linkURL, actions, id
 *
 * Layout:
 *  - Three visual columns using the same teaser image
 *  - Content card overlaid on the right image, matching the college design
 */
const CollegeTeaser = ({
  title,
  pretitle,
  description,
  imagePath,
  linkURL,
  actions,
  id,
}) => {
  if (!title && !description && !imagePath) {
    return null;
  }

  const resolvedImage = imagePath
    ? aemHeadlessClient.serveFromAem(imagePath)
    : null;
  const ctaActions = Array.isArray(actions) ? actions : [];

  return (
    <section id={id} className="cmp-collegeteaser">
      {/* Left image column */}
      <div className="cmp-collegeteaser__column">
        {resolvedImage && (
          <img
            src={resolvedImage}
            alt={title || ''}
            className="cmp-collegeteaser__image"
            loading="lazy"
          />
        )}
      </div>

      {/* Middle image column */}
      <div className="cmp-collegeteaser__column">
        {resolvedImage && (
          <img
            src={resolvedImage}
            alt={title || ''}
            className="cmp-collegeteaser__image"
            loading="lazy"
          />
        )}
      </div>

      {/* Right image + content overlay column */}
      <div className="cmp-collegeteaser__column">
        {resolvedImage && (
          <img
            src={resolvedImage}
            alt={title || ''}
            className="cmp-collegeteaser__image"
            loading="lazy"
          />
        )}
        <div className="cmp-collegeteaser__content-wrapper">
          <div className="cmp-collegeteaser__card">
            {pretitle && (
              <div className="cmp-collegeteaser__pretitle">
                {pretitle}
              </div>
            )}
            {title && (
              <h2 className="cmp-collegeteaser__title">
                {linkURL ? (
                  <a href={linkURL}>
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h2>
            )}
            {description && (
              <div
                className="cmp-collegeteaser__description"
                // The description is trusted HTML from AEM authoring.
                dangerouslySetInnerHTML={{ __html: description }}
              />
            )}
            {ctaActions.length > 0 && (
              <div className="cmp-collegeteaser__actions">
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
};

CollegeTeaser.propTypes = {
  title: PropTypes.string,
  pretitle: PropTypes.string,
  description: PropTypes.string,
  imagePath: PropTypes.string,
  linkURL: PropTypes.string,
  actions: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string,
      url: PropTypes.string,
    }),
  ),
  id: PropTypes.string,
};

export default CollegeTeaser;

