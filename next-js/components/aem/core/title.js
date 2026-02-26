/**
 * React renderer for AEM Core Component: Title (V2)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Title
 *
 * Expected model props:
 *   - text {string} - the heading text
 *   - type {string} - heading level (e.g. "h1", "h2", "h3")
 *   - linkURL {string} - optional link URL
 *   - linkDisabled {boolean} - whether linking is disabled
 *   - id {string} - optional DOM id
 */
const VALID_HEADING_LEVELS = new Set(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

const AemTitle = ({ text, type = 'h2', linkURL, linkDisabled, id }) => {
  if (!text) {
    return null;
  }

  const HeadingTag = VALID_HEADING_LEVELS.has(type) ? type : 'h2';

  const headingStyles = {
    h1: 'text-4xl font-bold tracking-tight text-gray-900',
    h2: 'text-3xl font-semibold tracking-tight text-gray-900',
    h3: 'text-2xl font-semibold text-gray-900',
    h4: 'text-xl font-medium text-gray-900',
    h5: 'text-lg font-medium text-gray-900',
    h6: 'text-base font-medium text-gray-900',
  };

  const content = (
    <HeadingTag id={id} className={`cmp-title__text ${headingStyles[HeadingTag]}`}>
      {text}
    </HeadingTag>
  );

  if (linkURL && !linkDisabled) {
    return (
      <div className="cmp-title">
        <a href={linkURL} className="hover:underline">
          {content}
        </a>
      </div>
    );
  }

  return <div className="cmp-title">{content}</div>;
};

export default AemTitle;
