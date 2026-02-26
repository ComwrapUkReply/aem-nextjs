---
name: aem-component-variant
description: Create variants of AEM Core Components with custom styles and functionality, including AEM proxy components, dialogs, Sling Models, SCSS (BEM), and Next.js React renderers. Use when creating a new component variant, extending a core component, adding component styles, or creating a teaser/card/hero variant.
---

# AEM Core Component Variant

## When to Use This Skill

- Use this skill when the user wants to:
  - Create a **variant** of an existing AEM Core Component (for example a new teaser layout).
  - Add **project-specific styles** or layout changes while still leveraging Core Component functionality.
  - Keep the variant **compatible with the Next.js frontend** in `next-js/`.
- Do **not** use this skill for:
  - Completely unrelated components with no relation to Core Components.
  - Back-end-only changes with no JSON export.

## High-Level Overview

This project already:
- Proxies most Core Components under `wknd-next/components/*` in `ui.apps/`.
- Renders them in Next.js through `next-js/components/aem/core/*` and the mapper in `next-js/lib/component-mapper.js`.
- Shares design tokens via `ui.frontend/src/scss/_variables.scss` and `ui.frontend/src/scss/_mixins.scss`.

There are **two allowed variant strategies**:
- **Style System variant (CSS-only)**: Reuses the same resource type but uses additional CSS modifier classes applied by AEM policies.
- **Proxy component variant (new resource type)**: Creates a new component that extends a Core Component via `sling:resourceSuperType`, with optional dialog, Sling Model, SCSS, and a dedicated React renderer.

Use the decision tree below to pick the right approach, then follow the corresponding workflow.

## Decision Tree: Style System vs Proxy Component

1. **Do you need new dialog fields or new JSON properties?**
   - Yes → Use **Proxy Component Variant**.
   - No → Go to Question 2.
2. **Do you need to change the HTML structure or add new interactive behavior (JavaScript) in Next.js?**
   - Yes → Use **Proxy Component Variant**.
   - No → Go to Question 3.
3. **Is the change primarily visual (spacing, typography, image crops, alignment, color, simple badges)?**
   - Yes → Use **Style System Variant**.
   - No / Unsure → Prefer **Proxy Component Variant** to keep behavior explicit.

When in doubt, pick **Proxy Component Variant**; it is more explicit and keeps variants easier to reason about.

---

## Workflow A – Style System Variant (CSS-Only)

Use this when **only visuals change** and the existing Teaser (or other Core Component) JSON model is sufficient.

### A1. Naming and Inputs

- Choose a **variant name** in `kebab-case`, for example:
  - `teaser--card`
  - `teaser--college`
- The resulting BEM modifier class must follow:
  - `.cmp-teaser--{variantNameWithoutPrefix}`

### A2. SCSS: Add Variant Styles

1. Open `ui.frontend/src/scss/components/_teaser.scss`.
2. Inside `.cmp-teaser { ... }`, add a modifier block for the variant.

Example pattern (do not copy blindly; adapt to the design and tokens):

```scss
.cmp-teaser {
  // existing core styles...

  &--college {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: $spacing-md;

    @media (min-width: $breakpoint-lg) {
      gap: $spacing-lg;
    }

    .cmp-teaser__image {
      // College teaser specific image behavior
    }

    .cmp-teaser__content {
      // College teaser specific content behavior
    }
  }
}
```

Rules:
- **Always** reuse tokens from `_variables.scss` and mixins from `_mixins.scss`.
- Keep styles **scoped to the BEM block**; do not style global tags.

You normally do **not** need to touch `ui.frontend/src/scss/main.scss` because `_teaser.scss` is already imported there.

### A3. Next.js React Renderer: Respect Style System Classes

1. Open `next-js/components/aem/core/teaser.js`.
2. Ensure the component:
   - Accepts `appliedCssClassNames` from the `.model.json`.
   - Applies it to the root wrapper element.
3. Use a **defensive** pattern to avoid unsafe values.

Recommended pattern:

```jsx
const AemTeaser = ({
  title,
  pretitle,
  description,
  titleType = 'h2',
  imagePath,
  linkURL,
  actions,
  id,
  appliedCssClassNames,
}) => {
  const safeClasses = typeof appliedCssClassNames === 'string' ? appliedCssClassNames : '';

  return (
    <div
      id={id}
      className={`cmp-teaser ${safeClasses}`.trim()}
    >
      {/* existing teaser rendering */}
    </div>
  );
};
```

Guidelines:
- Use **const** for variables.
- Prefer **early returns** for invalid data (`if (!title && !description && !imagePath) return null;`).
- Never rely on `.then()`; always use `await` when you add async logic.

### A4. AEM Style System Policy

This step is performed **inside AEM author**, not in code:

1. In the AEM Template Editor, select the component’s policy (for example, Teaser on your page template).
2. Under **Styles / Style System**, add a new style:
   - Title: Human-readable name (for example, “College Teaser”).
   - CSS class: the modifier class without the dot (for example, `cmp-teaser--college`).
3. Save the policy and verify that authors can choose the style in the component toolbar.

Once selected, AEM will emit `appliedCssClassNames` in `.model.json`, and the Next.js renderer will apply the class to the DOM.

---

## Workflow B – Proxy Component Variant (New Resource Type)

Use this when you need:
- Custom dialog fields.
- Additional JSON properties.
- Different HTML structure or layout.
- Extra behavior in the Next.js renderer.

### B1. Choose a Resource Type and Folder Name

- Resource type pattern: `wknd-next/components/{componentname}`.
- Use **lowercase without hyphens** for the folder name, for example:
  - `collegeteaser`
  - `largeteaser`

Throughout this workflow we assume the new variant is:
- Resource type: `wknd-next/components/collegeteaser`
- JCR folder: `ui.apps/src/main/content/jcr_root/apps/wknd-next/components/collegeteaser`

### B2. Create the AEM Component Definition

Files to create under `ui.apps/src/main/content/jcr_root/apps/wknd-next/components/collegeteaser/`:

1. `.content.xml` – declares the component and extends the core Teaser:
   - `sling:resourceSuperType="wknd-next/components/teaser"` (project proxy of core Teaser).
   - `componentGroup="WKND Next - Content"`.
2. `_cq_editConfig.xml` – inherits edit config:
   - `cq:inherit="{Boolean}true"`.
3. `_cq_dialog/.content.xml` (optional) – add custom dialog fields using Granite UI patterns.

Use the templates in `templates.md` for exact XML skeletons.

### B3. (Optional) Sling Model for Extra Properties

Only create a Sling Model if you introduce **new persisted dialog fields** that must be exported to `.model.json`.

1. Add a Java class under `core/src/main/java/com/szymon/wkndnext/core/models/CollegeTeaserModel.java`.
2. Follow the pattern from `HeroBannerModel`:
   - `@Model(adaptables = SlingHttpServletRequest.class, adapters = { CollegeTeaserModel.class, ComponentExporter.class }, resourceType = "wknd-next/components/collegeteaser")`.
   - `@Exporter(name = ExporterConstants.SLING_MODEL_EXPORTER_NAME, extensions = ExporterConstants.SLING_MODEL_EXTENSION)`.
3. Add `@ValueMapValue` fields for each dialog property and expose getters.
4. Implement `getExportedType()` returning the resource type.

If you only reuse fields already exported by the super-type, you may skip this step.

### B4. SCSS for the Variant Component

1. Create `ui.frontend/src/scss/components/_collegeteaser.scss`.
2. Structure it as a BEM block:

```scss
.cmp-collegeteaser {
  // Base layout using $spacing-*, $color-*, $breakpoint-* tokens

  &__image {
    // Image styles
  }

  &__content {
    // Content styles
  }

  &__title {
    // Title styles, use @include link-hover; for links
  }
}
```

3. Import the SCSS in `ui.frontend/src/scss/main.scss`:

```scss
@import 'components/collegeteaser';
```

Rules:
- Only style the `.cmp-collegeteaser` block and its elements.
- Reuse tokens from `_variables.scss` and helpers from `_mixins.scss`.

### B5. Next.js React Renderer

1. Create `next-js/components/aem/custom/college-teaser.js`.
2. Implement a defensive React component that consumes the `.model.json` output:
   - Accept core Teaser-like props (title, description, image paths, link URLs, etc.).
   - Optionally accept new fields from the Sling Model.
   - Use `aemHeadlessClient.serveFromAem()` to resolve image paths.
   - Return `null` when lacking essential data to avoid broken UI.

3. Use BEM classes aligned with your SCSS:
   - Root: `cmp-collegeteaser`.
   - Elements: `cmp-collegeteaser__image`, `cmp-collegeteaser__content`, etc.

### B6. Export and Map the Component in Next.js

1. Add the new component to the custom barrel export:
   - File: `next-js/components/aem/custom/index.js`.
   - Export name: `CollegeTeaser`.
2. Register the mapping in `next-js/lib/component-mapper.js`:
   - Add `'wknd-next/components/collegeteaser': CollegeTeaser` to `COMPONENT_MAP`.
3. If the component is Content Fragment–backed:
   - Add its resource type to `CF_BACKED_TYPES`.
   - Extend `resolveCfData()` in `next-js/pages/site/[...path].js` with a new case.

### B7. Authoring and Verification

1. Deploy the changes to AEM (Maven build with `ui.apps` and `core`).
2. In AEM, drop the new component onto a page.
3. Fill in any custom fields in the dialog.
4. Open the corresponding `/site/...` route in the Next.js app.
5. Verify:
   - The component renders correctly.
   - Styles from `_collegeteaser.scss` apply as expected.
   - JSON output contains any new Sling Model properties if applicable.

---

## Quick Reference Checklist

### Style System Variant

- [ ] Variant class added to `ui.frontend/src/scss/components/_teaser.scss`.
- [ ] Variant uses `$color-*`, `$spacing-*`, `$breakpoint-*` tokens and mixins.
- [ ] `next-js/components/aem/core/teaser.js` reads and forwards `appliedCssClassNames`.
- [ ] AEM Style System policy exposes the new style with correct CSS class.
- [ ] Variant works in both AEM author and Next.js `/site/*` routes.

### Proxy Component Variant

- [ ] New component folder in `ui.apps/.../components/{name}` with `.content.xml`.
- [ ] `sling:resourceSuperType` points at the existing component being extended.
- [ ] Optional `_cq_dialog` and `_cq_editConfig` present and valid.
- [ ] Optional Sling Model in `core/.../models/{Name}Model.java` (if new properties needed).
- [ ] SCSS partial created and imported in `ui.frontend/src/scss/main.scss`.
- [ ] React renderer created under `next-js/components/aem/custom/` with BEM markup.
- [ ] Component exported in `next-js/components/aem/custom/index.js`.
- [ ] Resource type mapped in `next-js/lib/component-mapper.js`.
- [ ] (If needed) CF integration updated in `CF_BACKED_TYPES` and `resolveCfData()`.

---

## Additional Resources

- Use [`templates.md`](templates.md) in this same skill folder for copy-paste templates of XML, Java, SCSS, and React files.
- Refer to existing examples in the repository:
  - `ui.apps/.../components/teaser/` for a proxy to the Core Teaser.
  - `HeroBannerModel.java` and `hero-banner.js` for a full custom component pattern.

