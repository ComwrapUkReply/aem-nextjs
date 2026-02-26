# AEM Component Variant Templates

Use these templates as starting points when applying the **AEM Core Component Variant** skill. Adjust names, titles, and fields to match the specific variant you are building.

All examples assume a proxy variant called **College Teaser** with:
- Resource type: `wknd-next/components/collegeteaser`
- Java class: `CollegeTeaserModel`
- BEM block: `.cmp-collegeteaser`

---

## 1. AEM Component Definition – `.content.xml`

Location:
- `ui.apps/src/main/content/jcr_root/apps/wknd-next/components/collegeteaser/.content.xml`

Template:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jcr:root
    xmlns:sling="http://sling.apache.org/jcr/sling/1.0"
    xmlns:cq="http://www.day.com/jcr/cq/1.0"
    xmlns:jcr="http://www.jcp.org/jcr/1.0"
    jcr:primaryType="cq:Component"
    jcr:title="College Teaser"
    jcr:description="Variant of the Teaser component with College layout"
    sling:resourceSuperType="wknd-next/components/teaser"
    componentGroup="WKND Next - Content"/>
```

Key points:
- `sling:resourceSuperType` points to the existing project proxy for Teaser.
- `componentGroup` must remain `WKND Next - Content`.

---

## 2. Edit Config – `_cq_editConfig.xml`

Location:
- `ui.apps/src/main/content/jcr_root/apps/wknd-next/components/collegeteaser/_cq_editConfig.xml`

Template:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jcr:root
    xmlns:cq="http://www.day.com/jcr/cq/1.0"
    xmlns:jcr="http://www.jcp.org/jcr/1.0"
    jcr:primaryType="cq:EditConfig"
    cq:inherit="{Boolean}true"/>
```

Key points:
- `cq:inherit="{Boolean}true"` ensures authoring behavior from the super-type is reused.

---

## 3. Dialog – `_cq_dialog/.content.xml`

Location:
- `ui.apps/src/main/content/jcr_root/apps/wknd-next/components/collegeteaser/_cq_dialog/.content.xml`

Template (single tab with one extra field):

```xml
<?xml version="1.0" encoding="UTF-8"?>
<jcr:root
    xmlns:sling="http://sling.apache.org/jcr/sling/1.0"
    xmlns:cq="http://www.day.com/jcr/cq/1.0"
    xmlns:jcr="http://www.jcp.org/jcr/1.0"
    xmlns:nt="http://www.jcp.org/jcr/nt/1.0"
    jcr:primaryType="nt:unstructured"
    jcr:title="College Teaser"
    sling:resourceType="cq/gui/components/authoring/dialog">
    <content
        jcr:primaryType="nt:unstructured"
        sling:resourceType="granite/ui/components/coral/foundation/container">
        <items jcr:primaryType="nt:unstructured">
            <tabs
                jcr:primaryType="nt:unstructured"
                sling:resourceType="granite/ui/components/coral/foundation/tabs"
                maximized="{Boolean}true">
                <items jcr:primaryType="nt:unstructured">
                    <properties
                        jcr:primaryType="nt:unstructured"
                        jcr:title="Properties"
                        sling:resourceType="granite/ui/components/coral/foundation/container"
                        margin="{Boolean}true">
                        <items jcr:primaryType="nt:unstructured">
                            <columns
                                jcr:primaryType="nt:unstructured"
                                sling:resourceType="granite/ui/components/coral/foundation/fixedcolumns"
                                margin="{Boolean}true">
                                <items jcr:primaryType="nt:unstructured">
                                    <column
                                        jcr:primaryType="nt:unstructured"
                                        sling:resourceType="granite/ui/components/coral/foundation/container">
                                        <items jcr:primaryType="nt:unstructured">
                                            <!-- Example additional field -->
                                            <badgeLabel
                                                jcr:primaryType="nt:unstructured"
                                                sling:resourceType="granite/ui/components/coral/foundation/form/textfield"
                                                fieldLabel="Badge label"
                                                fieldDescription="Optional badge label displayed above the title"
                                                name="./badgeLabel"/>
                                        </items>
                                    </column>
                                </items>
                            </columns>
                        </items>
                    </properties>
                </items>
            </tabs>
        </items>
    </content>
</jcr:root>
```

Add fields inside `<items>` as needed following the Granite UI pattern.

---

## 4. Sling Model – `CollegeTeaserModel.java`

Location:
- `core/src/main/java/com/szymon/wkndnext/core/models/CollegeTeaserModel.java`

Template:

```java
package com.szymon.wkndnext.core.models;

import com.adobe.cq.export.json.ComponentExporter;
import com.adobe.cq.export.json.ExporterConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Exporter;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

@Model(
    adaptables = SlingHttpServletRequest.class,
    adapters = { CollegeTeaserModel.class, ComponentExporter.class },
    resourceType = CollegeTeaserModel.RESOURCE_TYPE,
    defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL
)
@Exporter(
    name = ExporterConstants.SLING_MODEL_EXPORTER_NAME,
    extensions = ExporterConstants.SLING_MODEL_EXTENSION
)
public class CollegeTeaserModel implements ComponentExporter {

    static final String RESOURCE_TYPE = "wknd-next/components/collegeteaser";

    @ValueMapValue
    private String title;

    @ValueMapValue
    private String description;

    @ValueMapValue
    private String imagePath;

    @ValueMapValue
    private String linkURL;

    @ValueMapValue
    private String badgeLabel;

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public String getImagePath() {
        return imagePath;
    }

    public String getLinkURL() {
        return linkURL;
    }

    public String getBadgeLabel() {
        return badgeLabel;
    }

    @Override
    public String getExportedType() {
        return RESOURCE_TYPE;
    }
}
```

Adapt fields and getters to match your dialog configuration.

---

## 5. SCSS Partial – `_collegeteaser.scss`

Location:
- `ui.frontend/src/scss/components/_collegeteaser.scss`

Template:

```scss
.cmp-collegeteaser {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;
  background: $color-background;

  @media (min-width: $breakpoint-lg) {
    gap: $spacing-lg;
  }

  &__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__content {
    padding: $spacing-lg;
  }

  &__badge {
    display: inline-block;
    margin-bottom: $spacing-xs;
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $color-text;
  }

  &__title {
    margin: 0 0 $spacing-md;
    font-size: 1.5rem;
    font-weight: 600;
    color: $color-text;

    a {
      color: inherit;
      @include link-hover;
    }
  }

  &__description {
    margin: 0 0 $spacing-md;
    color: $color-text-muted;
    font-size: $font-size-base;
  }
}
```

Remember to import the partial in `ui.frontend/src/scss/main.scss`:

```scss
@import "components/collegeteaser";
```

---

## 6. React Renderer – `college-teaser.js`

Location:
- `next-js/components/aem/custom/college-teaser.js`

Template:

```jsx
import PropTypes from 'prop-types';
import aemHeadlessClient from '../../../lib/aem-headless-client';

const CollegeTeaser = ({
  title,
  description,
  imagePath,
  linkURL,
  badgeLabel,
  id,
}) => {
  if (!title && !description && !imagePath) {
    return null;
  }

  const resolvedImage = imagePath
    ? aemHeadlessClient.serveFromAem(imagePath)
    : null;

  return (
    <section id={id} className="cmp-collegeteaser">
      {resolvedImage && (
        <div className="cmp-collegeteaser__image-wrapper">
          <img
            src={resolvedImage}
            alt={title || ''}
            className="cmp-collegeteaser__image"
            loading="lazy"
          />
        </div>
      )}
      <div className="cmp-collegeteaser__content">
        {badgeLabel && (
          <span className="cmp-collegeteaser__badge">
            {badgeLabel}
          </span>
        )}
        {title && (
          <h2 className="cmp-collegeteaser__title">
            {linkURL ? (
              <a href={linkURL}>
                {title}
              </a>
            ) : (
              title
            )}
          </h2>
        )}
        {description && (
          <p className="cmp-collegeteaser__description">
            {description}
          </p>
        )}
      </div>
    </section>
  );
};

CollegeTeaser.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  imagePath: PropTypes.string,
  linkURL: PropTypes.string,
  badgeLabel: PropTypes.string,
  id: PropTypes.string,
};

export default CollegeTeaser;
```

Adjust the JSX and props to match your design and Sling Model.

---

## 7. Barrel Export and Mapper Snippets

### 7.1 Custom Barrel Export

File:
- `next-js/components/aem/custom/index.js`

Addition:

```js
export { default as CollegeTeaser } from './college-teaser';
```

### 7.2 Component Mapper Entry

File:
- `next-js/lib/component-mapper.js`

Addition to imports:

```js
import {
  HeroBanner,
  AdventureList,
  CollegeTeaser,
} from '../components/aem/custom';
```

Addition to `COMPONENT_MAP`:

```js
'wknd-next/components/collegeteaser': CollegeTeaser,
```

Only add CF-related configuration if your variant is Content Fragment–backed.

