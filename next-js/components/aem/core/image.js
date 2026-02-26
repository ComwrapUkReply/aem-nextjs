import aemHeadlessClient from '../../../lib/aem-headless-client';

/**
 * React renderer for AEM Core Component: Image (V2)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Image
 *
 * Expected model props:
 *   - src {string} - image source path (relative to AEM)
 *   - alt {string} - alt text
 *   - title {string} - image title / tooltip
 *   - width {number} - image width
 *   - height {number} - image height
 *   - lazyEnabled {boolean} - whether lazy loading is enabled
 *   - linkURL {string} - optional link wrapping the image
 *   - id {string} - optional DOM id
 */
const AemImage = ({ src, alt = '', title, width, height, lazyEnabled = true, linkURL, id }) => {
  if (!src) {
    return null;
  }

  const resolvedSrc = aemHeadlessClient.serveFromAem(src);

  const imgElement = (
    <img
      id={id}
      src={resolvedSrc}
      alt={alt}
      title={title}
      width={width}
      height={height}
      loading={lazyEnabled ? 'lazy' : 'eager'}
      className="cmp-image__image max-w-full h-auto rounded-lg"
    />
  );

  if (linkURL) {
    return (
      <div className="cmp-image">
        <a href={linkURL} className="block">
          {imgElement}
        </a>
      </div>
    );
  }

  return <div className="cmp-image">{imgElement}</div>;
};

export default AemImage;
