import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueFiltersActive from "../demos/CatalogueFiltersActive.vue";
import CatalogueFiltersChips from "../demos/CatalogueFiltersChips.vue";
import CatalogueFiltersCompactSearch from "../demos/CatalogueFiltersCompactSearch.vue";
import CatalogueFiltersMore from "../demos/CatalogueFiltersMore.vue";
import CatalogueFiltersRange from "../demos/CatalogueFiltersRange.vue";
import CatalogueFiltersSearch from "../demos/CatalogueFiltersSearch.vue";
import CatalogueFiltersToolbar from "../demos/CatalogueFiltersToolbar.vue";

export default [
    { name: "ListToolbar", what: "The row above a list: its filters, how many, the search and the page's buttons.", href: "/components/filters.html#list-toolbar", group: "Filters and search", preview: CatalogueFiltersToolbar, scale: 0.5 },
    { name: "FilterChips", what: "A row of chips to pick one of a few states, each with a count.", href: "/components/filters.html#filter-chips", group: "Filters and search", preview: CatalogueFiltersChips, scale: 0.6 },
    { name: "ActiveFilterChips", what: "The filters in force, removable one by one, and «Nullstill filtre».", href: "/components/filters.html#active-filters", group: "Filters and search", preview: CatalogueFiltersActive, scale: 0.6 },
    { name: "More filters", what: "«Flere filtre»: the filters too wide for the row, in a panel.", href: "/components/filters.html#more-filters", group: "Filters and search", preview: CatalogueFiltersMore, scale: 0.6 },
    { name: "FilterRange", what: "A from and a to under one caption: a year, a price, hours.", href: "/components/filters.html#range", group: "Filters and search", preview: CatalogueFiltersRange, scale: 0.6 },
    { name: "CompactSearch", what: "The phone header's search: a magnifier that opens into a field.", href: "/components/filters.html#compact-search", group: "Filters and search", preview: CatalogueFiltersCompactSearch, scale: 0.6 },
    { name: "matchesSearch", what: "How every search reads a term: each word, anywhere in the row.", href: "/components/filters.html#how-search-matches", group: "Filters and search", preview: CatalogueFiltersSearch, scale: 0.6 }
] satisfies CatalogueEntry[];
