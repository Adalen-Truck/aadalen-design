import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueBusyNote from "../demos/CatalogueBusyNote.vue";
import CatalogueLoadingFigures from "../demos/CatalogueLoadingFigures.vue";
import CatalogueLoadingRows from "../demos/CatalogueLoadingRows.vue";
import CatalogueLoadingTable from "../demos/CatalogueLoadingTable.vue";
import LoadingChart from "../demos/LoadingChart.vue";
import LoadingFeed from "../demos/LoadingFeed.vue";
import LoadingFieldGrid from "../demos/LoadingFieldGrid.vue";

export default [
    { name: "TableSkeleton", what: "Grey rows and columns in a table's place while its first rows load.", href: "/components/loading.html#tableskeleton", group: "Loading", preview: CatalogueLoadingTable, scale: 0.5 },
    { name: "SkeletonLine", what: "One grey line of text, for the cells of an OpenVue table or an app's own tile while they load.", href: "/components/loading.html#skeleton-rows-in-an-openvue-table", group: "Loading", preview: CatalogueLoadingRows, scale: 0.6 },
    { name: "DetailGlance loading", what: "Key figures that keep their labels while the numbers load.", href: "/components/loading.html#key-figures", group: "Loading", preview: CatalogueLoadingFigures, scale: 0.5 },
    { name: "FieldGridSkeleton", what: "Labels over values, in columns, while a dialog's record loads.", href: "/components/loading.html#fieldgridskeleton", group: "Loading", preview: LoadingFieldGrid, scale: 0.4 },
    { name: "ChartSkeleton", what: "A chart's place, title and legend while its data loads.", href: "/components/loading.html#chartskeleton", group: "Loading", preview: LoadingChart, scale: 0.4 },
    { name: "TextSkeleton", what: "Lines of text, or a feed of entries, while they load.", href: "/components/loading.html#textskeleton", group: "Loading", preview: LoadingFeed, scale: 0.4 },
    { name: "BusyNote", what: "A small spinner and a line of text for work that runs while the page stays usable.", href: "/components/loading.html#busynote", group: "Loading", preview: CatalogueBusyNote, scale: 0.8 }
] satisfies CatalogueEntry[];
