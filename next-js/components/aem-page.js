/**
 * AEM Page Renderer
 *
 * Recursively walks the .model.json tree from AEM Content Services
 * and renders each component using the mapped React component.
 *
 * Three rendering modes per node:
 *   1. Mapped component with NO children -> render as leaf component
 *   2. Mapped component WITH children -> render component and pass children
 *   3. Unmapped type with children -> treat as container, recurse into children
 *
 * CF-backed components receive their GraphQL data via the cfData prop,
 * keyed by the component's node name in the .model.json tree.
 */
import { getComponent, CONTAINER_TYPES } from '../lib/component-mapper';

/**
 * Top-level page renderer.
 * @param {Object} props.model - the full .model.json response
 * @param {Object} props.cfData - map of componentKey -> GraphQL CF data
 */
const AemPage = ({ model, cfData = {} }) => {
  if (!model) {
    return null;
  }

  const items = model[':items'] ?? {};

  return (
    <div className="aem-page">
      {Object.entries(items).map(([key, item]) => (
        <AemComponent
          key={key}
          componentKey={key}
          model={item}
          cfData={cfData}
        />
      ))}
    </div>
  );
};

/**
 * Recursive component renderer.
 * Resolves the AEM resource type to a React component and renders it.
 * For containers and unmapped types with children, recurses into :items.
 */
const AemComponent = ({ componentKey, model, cfData }) => {
  if (!model || !model[':type']) {
    return null;
  }

  const resourceType = model[':type'];
  const Component = getComponent(resourceType);
  const children = model[':items'] ?? {};
  const hasChildren = Object.keys(children).length > 0;
  const isContainer = CONTAINER_TYPES.has(resourceType);

  // Render child components for containers or components with nested :items
  const renderedChildren = hasChildren ? (
    Object.entries(children).map(([key, child]) => (
      <AemComponent
        key={key}
        componentKey={key}
        model={child}
        cfData={cfData}
      />
    ))
  ) : null;

  // Mapped component found -- render it
  if (Component) {
    const fragmentData = cfData[componentKey] ?? null;

    return (
      <Component {...model} cfData={fragmentData}>
        {renderedChildren}
      </Component>
    );
  }

  // Container or unmapped type with children -- render as wrapper div
  if (isContainer || hasChildren) {
    return (
      <div className="aem-container" data-aem-type={resourceType}>
        {renderedChildren}
      </div>
    );
  }

  // Unmapped leaf component -- log for debugging, render nothing
  if (process.env.NODE_ENV === 'development') {
    console.warn(`[AemPage] No renderer for resource type: ${resourceType}`);
  }

  return null;
};

export default AemPage;
