import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueTable from "../demos/CatalogueTable.vue";
import CatalogueTableSelection from "../demos/CatalogueTableSelection.vue";

export default [
    { name: "DataTable", what: "A list with its search, filters, paging and empty states, as a table or as cards.", href: "/components/data-table.html#datatable", group: "Tables", preview: CatalogueTable, scale: 0.5 },
    { name: "SelectionActionBar", what: "The bar at the bottom for doing one thing to several chosen rows.", href: "/components/data-table.html#selectionactionbar", group: "Tables", preview: CatalogueTableSelection, scale: 0.5 }
] satisfies CatalogueEntry[];
