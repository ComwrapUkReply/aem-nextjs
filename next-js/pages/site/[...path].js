/**
 * Catch-all route for AEM-authored site pages.
 *
 * Routes like /site/home, /site/about, /site/products/overview resolve to
 * the AEM page at /content/wknd-next/us/en/{path}.model.json.
 *
 * Data fetching strategy (dual source):
 *   1. Fetch the page's .model.json for the full component tree
 *   2. Walk the tree to find CF-backed components (identified by CF_BACKED_TYPES)
 *   3. Issue GraphQL persisted queries for each CF-backed component
 *   4. Pass both the page model and CF data as props
 *
 * Existing routes (/, /adventures/[slug]) are unaffected.
 */
import Head from 'next/head';
import Layout from '../../components/layout';
import AemPage from '../../components/aem-page';
import aemHeadlessClient from '../../lib/aem-headless-client';
import { CF_BACKED_TYPES } from '../../lib/component-mapper';

/**
 * AEM site content base path -- adjust to match your AEM project structure.
 * The archetype default is /content/{appId}/{country}/{language}.
 */
const AEM_CONTENT_ROOT = '/content/wknd-next/us/en';

export default function SitePage({ model, cfData, pageTitle }) {
  return (
    <Layout>
      <Head>
        <title>{pageTitle || 'WKND'}</title>
      </Head>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
          <AemPage model={model} cfData={cfData} />
        </div>
      </section>
    </Layout>
  );
}

/**
 * Recursively walks the .model.json tree and collects all components
 * whose :type is a CF-backed type, along with their tree key.
 *
 * @param {Object} items - the :items object from a model node
 * @param {Object} result - accumulator keyed by component node name
 * @returns {Object} map of componentKey -> component model data
 */
function collectCfComponents(items, result = {}) {
  if (!items || typeof items !== 'object') {
    return result;
  }

  for (const [key, item] of Object.entries(items)) {
    if (item[':type'] && CF_BACKED_TYPES.has(item[':type'])) {
      result[key] = item;
    }

    // Recurse into nested containers
    if (item[':items']) {
      collectCfComponents(item[':items'], result);
    }
  }

  return result;
}

/**
 * Resolves GraphQL data for a CF-backed component based on its :type and config.
 * Extend this function as you add more CF-backed component types.
 *
 * @param {string} resourceType - the AEM resource type
 * @param {Object} componentModel - the component's .model.json data (contains filter/config)
 * @returns {Promise<*>} the resolved Content Fragment data
 */
async function resolveCfData(resourceType, componentModel) {
  switch (resourceType) {
    case 'wknd-next/components/adventurelist': {
      const res = await aemHeadlessClient.getAllAdventures();
      return res?.data?.adventureList?.items ?? [];
    }
    // Add more CF-backed types here:
    // case 'wknd-next/components/articlelist': { ... }
    default:
      return null;
  }
}

export async function getServerSideProps({ params }) {
  const pagePath = `${AEM_CONTENT_ROOT}/${params.path.join('/')}`;

  try {
    // Step 1: Fetch the full page component tree from Content Services
    const model = await aemHeadlessClient.getPageModel(pagePath);

    // Extract page title from the model (Core Page component exports jcr:title)
    const pageTitle = model?.title || model?.['jcr:title'] || null;

    // Step 2: Find CF-backed components and fetch their GraphQL data
    const cfComponents = collectCfComponents(model[':items'] ?? {});
    const cfData = {};

    const cfPromises = Object.entries(cfComponents).map(
      async ([key, component]) => {
        const data = await resolveCfData(component[':type'], component);
        cfData[key] = data;
      }
    );

    await Promise.all(cfPromises);

    return {
      props: {
        model,
        cfData,
        pageTitle,
      },
    };
  } catch (error) {
    console.error(`Failed to load AEM page at ${pagePath}:`, error.message);
    return { notFound: true };
  }
}
