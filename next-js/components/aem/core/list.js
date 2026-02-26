/**
 * React renderer for AEM Core Component: List (V2)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.List
 *
 * Expected model props:
 *   - items {Array} - array of { url, title, description, lastModified, path }
 *   - showDescription {boolean} - whether to show item descriptions
 *   - showModificationDate {boolean} - whether to show modification dates
 *   - linkItems {boolean} - whether items are linked
 *   - id {string} - optional DOM id
 */
const AemList = ({ items, showDescription, showModificationDate, linkItems = true, id }) => {
  const listItems = Array.isArray(items) ? items : [];

  if (listItems.length === 0) {
    return null;
  }

  return (
    <ul id={id} className="cmp-list">
      {listItems.map((item, index) => (
        <li key={item.path || index} className="cmp-list__item">
          {linkItems && item.url ? (
            <a href={item.url} className="cmp-list__item-link">
              {item.title}
            </a>
          ) : (
            <span className="cmp-list__item-title">{item.title}</span>
          )}
          {showDescription && item.description && (
            <p className="cmp-list__item-description">{item.description}</p>
          )}
          {showModificationDate && item.lastModified && (
            <time className="cmp-list__item-date">{item.lastModified}</time>
          )}
        </li>
      ))}
    </ul>
  );
};

export default AemList;
