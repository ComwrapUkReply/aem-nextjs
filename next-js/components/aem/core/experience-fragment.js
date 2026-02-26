/**
 * React renderer for AEM Core Component: Experience Fragment (V1)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.ExperienceFragment
 *
 * Experience Fragments contain nested :items just like a container.
 * The AemPage renderer handles the recursion; this component simply
 * wraps its children with a semantic landmark and BEM styling.
 *
 * The `name` prop from the model often hints at the XF role
 * (e.g. "header", "footer") for variant styling.
 *
 * Expected model props:
 *   - id {string} - optional DOM id
 *   - name {string} - optional fragment name hint (header, footer, etc.)
 *   - children {ReactNode} - child components rendered by the recursive AemComponent
 */
const VARIANT_MAP = {
  header: 'cmp-experiencefragment--header',
  footer: 'cmp-experiencefragment--footer',
};

const AemExperienceFragment = ({ id, name, children }) => {
  const variantClass = (name && VARIANT_MAP[name.toLowerCase()]) || '';
  const className = `cmp-experiencefragment ${variantClass}`.trim();
  const Tag = name?.toLowerCase() === 'footer' ? 'footer' : name?.toLowerCase() === 'header' ? 'header' : 'section';

  return (
    <Tag id={id} className={className}>
      <div className="cmp-experiencefragment__inner">
        {children}
      </div>
    </Tag>
  );
};

export default AemExperienceFragment;
