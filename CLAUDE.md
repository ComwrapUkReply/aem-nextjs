# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an AEM (Adobe Experience Manager) headless project with a decoupled Next.js frontend. It demonstrates both GraphQL-based Content Fragment delivery and Content Services page model rendering.

## Build Commands

### AEM Backend (Maven)
```bash
# Full build and deploy to local AEM author
mvn clean install -PautoInstallSinglePackage

# Build only (no deploy)
mvn clean install

# Deploy to publish instance
mvn clean install -PautoInstallSinglePackagePublish

# Run Java unit tests
mvn clean test

# Run integration tests (requires running AEM)
mvn clean verify -Plocal
```

### Next.js Frontend (in `next-js/` directory)
```bash
cd next-js
npm install
npm run dev      # Development server on localhost:3000
npm run build    # Production build
npm run start    # Start production server
```

### UI Frontend SCSS (in `ui.frontend/` directory)
```bash
cd ui.frontend
npm run build    # Compile SCSS for AEM clientlib
npm run watch    # Watch mode for development
```

### Cypress E2E Tests (in `ui.tests/test-module/` directory)
```bash
cd ui.tests/test-module
npm run test           # Run with Electron
npm run test-chrome    # Run with Chrome
npm run lint           # Lint test files
```

## Architecture

### Dual Rendering Strategy

The Next.js app supports two content delivery patterns:

1. **GraphQL Pages** (`/`, `/adventures/[slug]`): Fetch Content Fragment data via AEM Headless GraphQL persisted queries. Used for structured content like adventures.

2. **Content Services Pages** (`/site/[...path]`): Fetch full page component trees via `.model.json` endpoint. Maps AEM components to React components using the component mapper.

### Key Files

- `next-js/lib/aem-headless-client.js` - Singleton AEM client for GraphQL queries and page model fetching
- `next-js/lib/component-mapper.js` - Maps AEM resource types to React components; defines `CF_BACKED_TYPES` for components needing GraphQL data
- `next-js/components/aem-page.js` - Recursive renderer that walks `.model.json` tree and renders mapped components
- `next-js/pages/site/[...path].js` - Catch-all route that combines page model + CF data fetching

### Adding New AEM Components

1. Create React renderer in `next-js/components/aem/core/` (Core Components) or `next-js/components/aem/custom/` (custom)
2. Export from the appropriate index.js
3. Add mapping in `next-js/lib/component-mapper.js`: `'wknd-next/components/yourcomponent': YourComponent`
4. If component uses Content Fragments, add its type to `CF_BACKED_TYPES` and implement resolver in `resolveCfData()` in `next-js/pages/site/[...path].js`

### AEM Java Backend

- Sling Models in `core/src/main/java/com/szymon/wkndnext/core/models/`
- Component definitions in `ui.apps/src/main/content/jcr_root/apps/wknd-next/components/`
- Content at `/content/wknd-next/us/en/` (AEM_CONTENT_ROOT)

## Environment Configuration

Copy `next-js/.env.local.example` to `next-js/.env.local`:
- `NEXT_PUBLIC_AEM_HOST` - AEM instance URL (default: http://localhost:4502)
- `NEXT_PUBLIC_AEM_GRAPHQL_ENDPOINT` - GraphQL endpoint namespace (default: wknd-shared)
- `AEM_AUTH_METHOD` - `basic` or `dev-token`

## Prerequisites

- AEM as a Cloud Service or AEM 6.5.13+
- WKND Shared 2.0+ or WKND Site 2.0+ content package installed on AEM
- Node.js 16+ or 18+
- Maven 3
