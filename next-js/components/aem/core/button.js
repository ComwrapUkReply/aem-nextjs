/**
 * React renderer for AEM Core Component: Button (V1)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Button
 *
 * Expected model props:
 *   - text {string} - button label
 *   - link {string} - button URL
 *   - icon {string} - optional icon identifier
 *   - accessibilityLabel {string} - aria-label override
 *   - id {string} - optional DOM id
 */
const AemButton = ({ text, link, icon, accessibilityLabel, id }) => {
  if (!text) {
    return null;
  }

  const ButtonTag = link ? 'a' : 'button';
  const linkProps = link ? { href: link } : {};

  return (
    <ButtonTag
      id={id}
      {...linkProps}
      aria-label={accessibilityLabel || undefined}
      className="cmp-button inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400 transition-colors"
    >
      {icon && <span className="mr-2" aria-hidden="true">{icon}</span>}
      {text}
    </ButtonTag>
  );
};

export default AemButton;
