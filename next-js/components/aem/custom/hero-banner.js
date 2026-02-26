import aemHeadlessClient from '../../../lib/aem-headless-client';

/**
 * React renderer for custom AEM component: Hero Banner
 * Resource type: wknd-next/components/herobanner
 *
 * Expected model props from Sling Model JSON export:
 *   - heading {string} - hero heading text
 *   - description {string} - hero description text
 *   - backgroundImage {string} - DAM path for background image
 *   - ctaLabel {string} - optional call-to-action button label
 *   - ctaLink {string} - optional call-to-action URL
 */
const HeroBanner = ({ heading, description, backgroundImage, ctaLabel, ctaLink }) => {
  if (!heading && !description && !backgroundImage) {
    return null;
  }

  const resolvedBg = backgroundImage
    ? aemHeadlessClient.serveFromAem(backgroundImage)
    : null;

  return (
    <section className="cmp-herobanner relative flex items-center justify-center min-h-[400px] overflow-hidden">
      {resolvedBg && (
        <img
          src={resolvedBg}
          alt=""
          className="cmp-herobanner__background absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
      )}
      <div className="cmp-herobanner__overlay absolute inset-0 bg-black/40" />
      <div className="cmp-herobanner__content relative z-10 text-center text-white px-4 max-w-3xl mx-auto">
        {heading && (
          <h1 className="cmp-herobanner__heading text-4xl md:text-5xl font-bold tracking-tight">
            {heading}
          </h1>
        )}
        {description && (
          <p className="cmp-herobanner__description mt-4 text-lg md:text-xl opacity-90">
            {description}
          </p>
        )}
        {ctaLabel && ctaLink && (
          <a
            href={ctaLink}
            className="cmp-herobanner__cta mt-6 inline-flex items-center px-8 py-3 text-base font-medium rounded-md text-gray-900 bg-yellow-400 hover:bg-yellow-300 transition-colors"
          >
            {ctaLabel}
          </a>
        )}
      </div>
    </section>
  );
};

export default HeroBanner;
