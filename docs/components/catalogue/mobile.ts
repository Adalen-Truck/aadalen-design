import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueMobileActionBar from "../demos/CatalogueMobileActionBar.vue";
import CatalogueMobileListHeader from "../demos/CatalogueMobileListHeader.vue";
import CatalogueMobileMore from "../demos/CatalogueMobileMore.vue";
import CatalogueMobilePicker from "../demos/CatalogueMobilePicker.vue";
import CatalogueMobileSheet from "../demos/CatalogueMobileSheet.vue";
import CatalogueMobileTabBar from "../demos/CatalogueMobileTabBar.vue";

export default [
    { name: "BottomTabBar", what: "The row of tabs at the bottom of a phone: the app's main sections.", href: "/components/mobile.html#tab-dock", group: "Phone", preview: CatalogueMobileTabBar, scale: 0.6 },
    { name: "MoreScreen", what: "Everything else on a phone: the rest of the menu, the account, «Logg ut».", href: "/components/mobile.html#more", group: "Phone", preview: CatalogueMobileMore, scale: 0.45 },
    { name: "MobileListHeader", what: "A list's title, search and filters, kept in view as it scrolls.", href: "/components/mobile.html#list-bar", group: "Phone", preview: CatalogueMobileListHeader, scale: 0.6 },
    { name: "MobileActionBar", what: "A page's own buttons at the bottom of the phone, in place of the tabs.", href: "/components/mobile.html#action-bar", group: "Phone", preview: CatalogueMobileActionBar, scale: 0.6 },
    { name: "BottomSheet", what: "A panel that slides up for a small task, without leaving the page.", href: "/components/mobile.html#bottom-sheet", group: "Phone", preview: CatalogueMobileSheet, scale: 0.55 },
    { name: "OptionPickerSheet", what: "A sheet for picking one or several values from a short list.", href: "/components/mobile.html#option-picker", group: "Phone", preview: CatalogueMobilePicker, scale: 0.55 }
] satisfies CatalogueEntry[];
