/**
 * AEM Component Mapper
 *
 * Maps AEM component resource types (the :type field in .model.json)
 * to their React component renderers. Two categories:
 *
 * 1. Core Components - OOTB AEM components with built-in Sling Model exporters
 * 2. Custom Components - project-specific components with custom Sling Models
 *
 * CF-backed component types are tracked in CF_BACKED_TYPES so the page
 * renderer knows which components need additional GraphQL data fetching.
 *
 * To add a new component:
 *   1. Create the React renderer in components/aem/core/ or components/aem/custom/
 *   2. Add the mapping below: 'resource/type': ReactComponent
 *   3. If it uses Content Fragments, add its type to CF_BACKED_TYPES
 */
import {
  AemTitle,
  AemText,
  AemImage,
  AemButton,
  AemTeaser,
  AemSeparator,
  AemList,
  AemDownload,
  AemBreadcrumb,
  AemNavigation,
  AemCarousel,
  AemExperienceFragment,
} from '../components/aem/core';

import {
  HeroBanner,
  AdventureList,
} from '../components/aem/custom';

/**
 * Mapping of AEM resource types to React components.
 *
 * The keys must match the :type value from .model.json exactly.
 * Adjust the prefix (e.g. "wknd-next/components/") to match your
 * AEM project's appId from the archetype.
 */
const COMPONENT_MAP = {
  // ── Core Components ──────────────────────────────────────────────────
  'wknd-next/components/title': AemTitle,
  'wknd-next/components/text': AemText,
  'wknd-next/components/image': AemImage,
  'wknd-next/components/button': AemButton,
  'wknd-next/components/teaser': AemTeaser,
  'wknd-next/components/separator': AemSeparator,
  'wknd-next/components/list': AemList,
  'wknd-next/components/download': AemDownload,
  'wknd-next/components/breadcrumb': AemBreadcrumb,
  'wknd-next/components/navigation': AemNavigation,
  'wknd-next/components/carousel': AemCarousel,
  'wknd-next/components/experiencefragment': AemExperienceFragment,

  // ── Custom Components ────────────────────────────────────────────────
  'wknd-next/components/herobanner': HeroBanner,
  'wknd-next/components/adventurelist': AdventureList,
};

/**
 * Components whose :type is in this set require additional GraphQL
 * Content Fragment data to be fetched alongside the .model.json.
 * The page route uses this to determine which CF queries to issue.
 */
export const CF_BACKED_TYPES = new Set([
  'wknd-next/components/adventurelist',
]);

/**
 * Container resource types that should be recursed into
 * rather than rendered as leaf components.
 */
export const CONTAINER_TYPES = new Set([
  'wknd-next/components/container',
  'wknd-next/components/page',
  'wcm/foundation/components/responsivegrid',
]);

/**
 * Resolves an AEM resource type to its React component renderer.
 * @param {string} resourceType - the :type value from .model.json
 * @returns {Function|null} React component or null if unmapped
 */
export const getComponent = (resourceType) => {
  if (!resourceType) {
    return null;
  }
  return COMPONENT_MAP[resourceType] ?? null;
};
