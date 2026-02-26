/**
 * React renderer for AEM Core Component: Text (V2)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Text
 *
 * Expected model props:
 *   - text {string} - the text content (HTML if richText is true, plain string otherwise)
 *   - richText {boolean} - whether text contains HTML
 *   - id {string} - optional DOM id
 */
const AemText = ({ text, richText, id }) => {
  if (!text) {
    return null;
  }

  if (richText) {
    return (
      <div
        id={id}
        className="cmp-text prose prose-gray max-w-none"
        dangerouslySetInnerHTML={{ __html: text }}
      />
    );
  }

  return (
    <p id={id} className="cmp-text text-base text-gray-700 leading-relaxed">
      {text}
    </p>
  );
};

export default AemText;
