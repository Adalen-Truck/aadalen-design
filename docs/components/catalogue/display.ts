import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueDisplayGalleria from "../../foundations/demos/CatalogueDisplayGalleria.vue";
import DisplayDivider from "../../foundations/demos/DisplayDivider.vue";
import DisplayProgress from "../../foundations/demos/DisplayProgress.vue";
import DisplaySkeleton from "../../foundations/demos/DisplaySkeleton.vue";
import DisplayTable from "../../foundations/demos/DisplayTable.vue";

const page = "/foundations/display.html";

export default [
    { name: "DataTable from OpenVue", what: "A plain table: the lines of an order, a register, a report.", href: `${page}#datatable-from-openvue`, group: "Tables", preview: DisplayTable, scale: 0.45 },
    { name: "Galleria", what: "The photos of a machine, as small pictures that open full screen.", href: `${page}#galleria`, group: "Record pages", preview: CatalogueDisplayGalleria, scale: 0.5 },
    { name: "ProgressBar", what: "How far something has come, when it can be counted.", href: `${page}#progressbar`, group: "Feedback", preview: DisplayProgress, scale: 0.6 },
    { name: "Skeleton", what: "Grey shapes where something is about to appear.", href: `${page}#skeleton`, group: "Feedback", preview: DisplaySkeleton, scale: 0.6 },
    { name: "Divider", what: "A thin line between two parts, sometimes with «eller» in it.", href: `${page}#divider`, group: "Forms and dialogs", preview: DisplayDivider, scale: 0.6 }
] satisfies CatalogueEntry[];
