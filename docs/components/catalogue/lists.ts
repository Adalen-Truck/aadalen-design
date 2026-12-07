import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueListsCard from "../demos/CatalogueListsCard.vue";
import CatalogueListsControl from "../demos/CatalogueListsControl.vue";
import CatalogueListsDate from "../demos/CatalogueListsDate.vue";
import CatalogueListsFigure from "../demos/CatalogueListsFigure.vue";
import CatalogueListsGroup from "../demos/CatalogueListsGroup.vue";
import CatalogueListsHighlight from "../demos/CatalogueListsHighlight.vue";
import CatalogueListsIcon from "../demos/CatalogueListsIcon.vue";
import CatalogueListsPager from "../demos/CatalogueListsPager.vue";
import CatalogueListsSafeImage from "../demos/CatalogueListsSafeImage.vue";
import CatalogueListsSkeleton from "../demos/CatalogueListsSkeleton.vue";
import CatalogueListsThumb from "../demos/CatalogueListsThumb.vue";

export default [
    { name: "ListRowCard", what: "One card per thing in a list, that opens it: a machine, an order, a bid.", href: "/components/lists.html#list-row-card", group: "Lists", preview: CatalogueListsCard, scale: 0.5 },
    { name: "ListRowGroup", what: "The list itself, with a small heading, its count and «Vis alle».", href: "/components/lists.html#groups", group: "Lists", preview: CatalogueListsGroup, scale: 0.5 },
    { name: "ListRowFigure", what: "A labelled figure on a card, a price or a date, lined up down the list.", href: "/components/lists.html#list-row-card", group: "Lists", preview: CatalogueListsFigure, scale: 0.5 },
    { name: "ListRowThumb", what: "The machine's picture at the start of a card, or a quiet placeholder.", href: "/components/lists.html#leads", group: "Lists", preview: CatalogueListsThumb, scale: 0.6 },
    { name: "ListRowDate", what: "The day and month at the start of a card, for lists read by when.", href: "/components/lists.html#leads", group: "Lists", preview: CatalogueListsDate, scale: 0.6 },
    { name: "ListRowIcon", what: "An icon at the start of a card, for things without a picture.", href: "/components/lists.html#leads", group: "Lists", preview: CatalogueListsIcon, scale: 0.6 },
    { name: "ListRowItem", what: "A row of the list, with room for one button of its own beside the card.", href: "/components/lists.html#a-button-on-the-row", group: "Lists", preview: CatalogueListsControl, scale: 0.6 },
    { name: "ListRowSkeleton", what: "Grey rows shaped like the cards while the list loads.", href: "/components/lists.html#loading", group: "Lists", preview: CatalogueListsSkeleton, scale: 0.5 },
    { name: "ListPager", what: "The strip for paging through a long list.", href: "/components/lists.html#pager", group: "Lists", preview: CatalogueListsPager, scale: 0.6 },
    { name: "SafeImage", what: "A picture that shows a quiet placeholder when its link has run out.", href: "/components/lists.html#safe-image", group: "Lists", preview: CatalogueListsSafeImage, scale: 0.5 },
    { name: "HighlightText", what: "Marks each word of the search where it matched.", href: "/components/lists.html#highlighting-the-search", group: "Lists", preview: CatalogueListsHighlight, scale: 0.6 }
] satisfies CatalogueEntry[];
