import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueCallout from "../demos/CatalogueCallout.vue";
import CatalogueEmpty from "../demos/CatalogueEmpty.vue";
import CatalogueToast from "../demos/CatalogueToast.vue";
import Loader from "../demos/Loader.vue";

export default [
    { name: "Callout", what: "A message on the page the reader should see and act on.", href: "/components/feedback.html#callout", group: "Feedback", preview: CatalogueCallout, scale: 0.6 },
    { name: "EmptyState", what: "What a list shows when it is empty, failed, or nothing matches.", href: "/components/feedback.html#empty-state", group: "Feedback", preview: CatalogueEmpty, scale: 0.5 },
    { name: "Notifications", what: "A short confirmation that leaves by itself, with «Angre» when it can.", href: "/components/feedback.html#notifications", group: "Feedback", preview: CatalogueToast, scale: 0.7 },
    { name: "AppLoader", what: "The pulsing logo while the app starts.", href: "/components/feedback.html#app-loader", group: "Feedback", preview: Loader, scale: 0.5 }
] satisfies CatalogueEntry[];
