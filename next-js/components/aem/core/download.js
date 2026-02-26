/**
 * React renderer for AEM Core Component: Download (V1)
 * Consumes .model.json output from com.adobe.cq.wcm.core.components.models.Download
 *
 * Expected model props:
 *   - url {string} - download URL
 *   - title {string} - download title
 *   - description {string} - optional HTML description
 *   - filename {string} - file name
 *   - format {string} - MIME type
 *   - size {string} - file size label
 *   - actionText {string} - button label (e.g. "Download")
 *   - id {string} - optional DOM id
 */
import aemHeadlessClient from '../../../lib/aem-headless-client';

const AemDownload = ({ url, title, description, filename, format, size, actionText = 'Download', id }) => {
  if (!url) {
    return null;
  }

  const resolvedUrl = aemHeadlessClient.serveFromAem(url);

  return (
    <div id={id} className="cmp-download">
      <div className="cmp-download__icon">
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </div>
      <div className="cmp-download__content">
        {title && <h4 className="cmp-download__title">{title}</h4>}
        {description && (
          <div className="cmp-download__description" dangerouslySetInnerHTML={{ __html: description }} />
        )}
        <div className="cmp-download__properties">
          {filename && <span>{filename}</span>}
          {format && <span>{format}</span>}
          {size && <span>{size}</span>}
        </div>
        <a href={resolvedUrl} download className="cmp-download__action">
          {actionText}
        </a>
      </div>
    </div>
  );
};

export default AemDownload;
