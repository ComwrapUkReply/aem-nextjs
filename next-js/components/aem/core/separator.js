/**
 * React renderer for AEM Core Component: Separator (V1)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Separator
 *
 * Expected model props:
 *   - id {string} - optional DOM id
 */
const AemSeparator = ({ id }) => (
  <hr id={id} className="cmp-separator my-8 border-t border-gray-300" />
);

export default AemSeparator;
