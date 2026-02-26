package com.szymon.wkndnext.core.models;

import com.adobe.cq.export.json.ComponentExporter;
import com.adobe.cq.export.json.ExporterConstants;
import org.apache.sling.api.SlingHttpServletRequest;
import org.apache.sling.models.annotations.DefaultInjectionStrategy;
import org.apache.sling.models.annotations.Exporter;
import org.apache.sling.models.annotations.Model;
import org.apache.sling.models.annotations.injectorspecific.ValueMapValue;

/**
 * Sling Model for the Adventure List custom component.
 * Exports filter/display configuration as JSON via Content Services (.model.json).
 * The actual Content Fragment data is fetched by Next.js via GraphQL.
 */
@Model(
    adaptables = SlingHttpServletRequest.class,
    adapters = { AdventureListModel.class, ComponentExporter.class },
    resourceType = AdventureListModel.RESOURCE_TYPE,
    defaultInjectionStrategy = DefaultInjectionStrategy.OPTIONAL
)
@Exporter(
    name = ExporterConstants.SLING_MODEL_EXPORTER_NAME,
    extensions = ExporterConstants.SLING_MODEL_EXTENSION
)
public class AdventureListModel implements ComponentExporter {

    static final String RESOURCE_TYPE = "wknd-next/components/adventurelist";

    @ValueMapValue
    private String activityFilter;

    @ValueMapValue
    private int maxItems;

    public String getActivityFilter() {
        return activityFilter;
    }

    public int getMaxItems() {
        return maxItems;
    }

    @Override
    public String getExportedType() {
        return RESOURCE_TYPE;
    }
}
