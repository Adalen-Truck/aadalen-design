import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueDetailActionRow from "../demos/CatalogueDetailActionRow.vue";
import CatalogueDetailCard from "../demos/CatalogueDetailCard.vue";
import CatalogueDetailContact from "../demos/CatalogueDetailContact.vue";
import CatalogueDetailEmpty from "../demos/CatalogueDetailEmpty.vue";
import CatalogueDetailFacts from "../demos/CatalogueDetailFacts.vue";
import CatalogueDetailFileRow from "../demos/CatalogueDetailFileRow.vue";
import CatalogueDetailGlance from "../demos/CatalogueDetailGlance.vue";
import CatalogueDetailNavBar from "../demos/CatalogueDetailNavBar.vue";
import CatalogueDetailPage from "../demos/CatalogueDetailPage.vue";
import CatalogueDetailSection from "../demos/CatalogueDetailSection.vue";
import CatalogueDetailStatusBadge from "../demos/CatalogueDetailStatusBadge.vue";
import CatalogueDetailTracker from "../demos/CatalogueDetailTracker.vue";
import CatalogueRecordDrawer from "../demos/CatalogueRecordDrawer.vue";

const page = "/components/detail.html";

export default [
    { name: "DetailPageLayout", what: "The page about one record: its title, its sections and its actions beside them.", href: `${page}#detailpagelayout`, group: "Record pages", preview: CatalogueDetailPage, scale: 0.4 },
    { name: "RecordDrawer", what: "A record opened over its list on a computer, with the way to the next one.", href: `${page}#recorddrawer-and-listrecordview`, group: "Record pages", preview: CatalogueRecordDrawer, scale: 0.55 },
    { name: "DetailSection", what: "One block of a record page: a title, its content, a hairline under it.", href: `${page}#detailsection-and-detailempty`, group: "Record pages", preview: CatalogueDetailSection, scale: 0.75 },
    { name: "DetailEmpty", what: "A light dashed row for a section with nothing in it yet, and the way to add it.", href: `${page}#detailsection-and-detailempty`, group: "Record pages", preview: CatalogueDetailEmpty, scale: 0.85 },
    { name: "DetailGlance", what: "Two to four headline figures under a page's title.", href: `${page}#detailglance`, group: "Record pages", preview: CatalogueDetailGlance, scale: 0.7 },
    { name: "DetailFacts", what: "Labelled facts about a record, stacked, in rows or in a grid.", href: `${page}#detailfacts`, group: "Record pages", preview: CatalogueDetailFacts, scale: 0.7 },
    { name: "DetailContact", what: "A person on a record, with the ways to reach them under it.", href: `${page}#detailcontact-and-detailactionrow`, group: "Record pages", preview: CatalogueDetailContact, scale: 0.8 },
    { name: "DetailActionRow", what: "A row that goes somewhere: a phone number, an address, another page.", href: `${page}#detailcontact-and-detailactionrow`, group: "Record pages", preview: CatalogueDetailActionRow, scale: 0.75 },
    { name: "DetailFileRow", what: "One document or photo to download.", href: `${page}#detailfilerow`, group: "Record pages", preview: CatalogueDetailFileRow, scale: 0.8 },
    { name: "DetailStatusBadge", what: "The one way the apps show a status, coloured by how things stand.", href: `${page}#detailstatusbadge`, group: "Record pages", preview: CatalogueDetailStatusBadge, scale: 0.85 },
    { name: "DetailCard", what: "One of a list of like things inside a section: a visit, a job.", href: `${page}#detailcard`, group: "Record pages", preview: CatalogueDetailCard, scale: 0.7 },
    { name: "DetailTracker", what: "Where a record is in its life: an order on its way, a bid waiting for an answer.", href: `${page}#detailtracker`, group: "Record pages", preview: CatalogueDetailTracker, scale: 0.6 },
    { name: "DetailNavBar", what: "The phone's top bar with the way back to the page before.", href: `${page}#detailnavbar`, group: "Record pages", preview: CatalogueDetailNavBar, scale: 0.8 }
] satisfies CatalogueEntry[];
