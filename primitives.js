/**
 * Which OpenVue modules an app may import itself, and which the kit replaces.
 *
 * The kit has three layers, and this file draws the line between the last two:
 *
 * 1. The theme (`src/styles/theme.css`, `src/preset.ts`) gives every OpenVue
 *    component Ådalen's look, without changing the component.
 * 2. The primitives: OpenVue's own components, which an app imports straight
 *    from `openvue/*`. The kit does not wrap them: a wrapper that only passes
 *    props through would have to forward every prop, slot and `pt` option, and
 *    every new need would wait for a kit release.
 * 3. The patterns: the kit's components (`@aadalen/ui`), each of which adds
 *    behaviour or a rule that OpenVue does not have: DataTable, FormField,
 *    ConfirmDialog, the record and list pages.
 *
 * An OpenVue module is in one of three lists. A module in none of them is not
 * yet decided: an app that wants it asks the kit first, which adds it to
 * OPENVUE_PRIMITIVES with a section on the design site, builds a pattern for
 * it, or puts it in OPENVUE_REPLACED.
 *
 * Plain JavaScript, not TypeScript, so that an app's `eslint.config.js` can
 * import it from node_modules (Node does not strip types there). The shared
 * lint rule (`@drwade/eslint-config/primitives`) reads OPENVUE_IMPORT_RULE.
 */

/**
 * The OpenVue components an app imports itself.
 *
 * `docs` is the component's section on the design site (`test/primitives.spec.ts`
 * checks the heading exists). `look` says where its Ådalen look comes from:
 * - `"preset"`: its own block in `src/preset.ts` (`components.<module>`);
 * - `"theme.css"`: rules on its `.p-<module>` classes in `src/styles/theme.css`;
 * - `"tokens"`: nothing of its own; the semantic tokens the preset sets for
 *   every component (primary, surfaces, borders, focus) are enough.
 *
 * @type {readonly import("./primitives").OpenVuePrimitive[]}
 */
export const OPENVUE_PRIMITIVES = [
    // Buttons and fields (docs/foundations/controls.md)
    { module: "button", name: "Button", docs: "/foundations/controls#button", look: "preset" },
    { module: "buttongroup", name: "ButtonGroup", docs: "/foundations/controls#buttongroup", look: "tokens" },
    { module: "inputtext", name: "InputText", docs: "/foundations/controls#text-and-number-fields", look: "theme.css" },
    { module: "inputnumber", name: "InputNumber", docs: "/foundations/controls#text-and-number-fields", look: "theme.css" },
    { module: "textarea", name: "Textarea", docs: "/foundations/controls#text-and-number-fields", look: "theme.css" },
    { module: "password", name: "Password", docs: "/foundations/controls#password", look: "tokens" },
    { module: "iconfield", name: "IconField", docs: "/foundations/controls#iconfield", look: "tokens" },
    { module: "inputicon", name: "InputIcon", docs: "/foundations/controls#iconfield", look: "tokens" },
    { module: "select", name: "Select", docs: "/foundations/controls#select-and-datepicker", look: "theme.css" },
    { module: "multiselect", name: "MultiSelect", docs: "/foundations/controls#select-and-datepicker", look: "theme.css" },
    { module: "datepicker", name: "DatePicker", docs: "/foundations/controls#select-and-datepicker", look: "theme.css" },
    { module: "autocomplete", name: "AutoComplete", docs: "/foundations/controls#autocomplete", look: "theme.css" },
    { module: "listbox", name: "Listbox", docs: "/foundations/controls#listbox", look: "tokens" },
    { module: "selectbutton", name: "SelectButton", docs: "/foundations/controls#selectbutton", look: "tokens" },
    { module: "checkbox", name: "Checkbox", docs: "/foundations/controls#checkbox-radio-button-and-toggle", look: "tokens" },
    { module: "radiobutton", name: "RadioButton", docs: "/foundations/controls#checkbox-radio-button-and-toggle", look: "tokens" },
    { module: "toggleswitch", name: "ToggleSwitch", docs: "/foundations/controls#checkbox-radio-button-and-toggle", look: "preset" },
    { module: "tag", name: "Tag", docs: "/foundations/controls#tag", look: "preset" },
    { module: "badge", name: "Badge", docs: "/foundations/controls#badge", look: "tokens" },
    { module: "overlaybadge", name: "OverlayBadge", docs: "/foundations/controls#badge", look: "tokens" },
    { module: "message", name: "Message", docs: "/foundations/controls#message", look: "preset" },
    { module: "tabs", name: "Tabs", docs: "/foundations/controls#tabs", look: "tokens" },
    { module: "tablist", name: "TabList", docs: "/foundations/controls#tabs", look: "tokens" },
    { module: "tab", name: "Tab", docs: "/foundations/controls#tabs", look: "tokens" },
    { module: "tabpanels", name: "TabPanels", docs: "/foundations/controls#tabs", look: "tokens" },
    { module: "tabpanel", name: "TabPanel", docs: "/foundations/controls#tabs", look: "tokens" },
    { module: "popover", name: "Popover", docs: "/foundations/controls#popover", look: "tokens" },
    { module: "menu", name: "Menu", docs: "/foundations/controls#menu", look: "tokens" },
    { module: "dialog", name: "Dialog", docs: "/foundations/controls#dialog", look: "theme.css" },
    { module: "drawer", name: "Drawer", docs: "/foundations/controls#drawer", look: "theme.css" },

    // Tables, photos and progress (docs/foundations/display.md)
    { module: "datatable", name: "DataTable", docs: "/foundations/display#datatable-from-openvue", look: "tokens" },
    { module: "column", name: "Column", docs: "/foundations/display#datatable-from-openvue", look: "tokens" },
    { module: "galleria", name: "Galleria", docs: "/foundations/display#galleria", look: "tokens" },
    { module: "progressbar", name: "ProgressBar", docs: "/foundations/display#progressbar", look: "tokens" },
    { module: "skeleton", name: "Skeleton", docs: "/foundations/display#skeleton", look: "preset" },
    { module: "divider", name: "Divider", docs: "/foundations/display#divider", look: "tokens" }
];

/**
 * OpenVue modules that draw nothing: the plugin, the services the kit's own
 * components need, and types. Always allowed.
 *
 * @type {readonly import("./primitives").OpenVuePlumbing[]}
 */
export const OPENVUE_PLUMBING = [
    { module: "config", why: "Installs OpenVue with the kit's preset (app.use(OpenVue, …))." },
    { module: "toastservice", why: "The kit's NotificationsHost draws its notifications with OpenVue's toast service." },
    { module: "menuitem", why: "The MenuItem type, for Menu's model." }
];

/**
 * OpenVue modules an app does not import, because the kit has its own way:
 * `use` is what to take instead, and becomes the lint message. `component` is
 * the tag the module draws, for an app that registers OpenVue components
 * globally or auto-imports them, where no import statement shows them.
 *
 * @type {readonly import("./primitives").OpenVueReplaced[]}
 */
export const OPENVUE_REPLACED = [
    { module: "toast", component: "Toast", use: "The kit's NotificationsHost, mounted once in the layout (@aadalen/ui)." },
    { module: "usetoast", use: "notify(), notifySuccess() or notifyError() from @aadalen/ui." },
    { module: "confirmdialog", component: "ConfirmDialog", use: "The kit's ConfirmHost, mounted once, for confirmAction(); or the kit's ConfirmDialog drawn on the page (@aadalen/ui)." },
    { module: "useconfirm", use: "confirmAction() from @aadalen/ui: it runs the action and keeps the dialog open if it fails." },
    { module: "confirmationservice", use: "Nothing: the kit's ConfirmHost needs no service." },
    { module: "confirmationeventbus", use: "confirmAction() (@aadalen/ui); a test mounts ConfirmHost and presses its buttons." },
    { module: "card", component: "Card", use: "DetailCard on a record page; elsewhere an element with the surface-quiet class (theme.css)." },
    { module: "ripple", use: "Nothing: the kit's controls have no ripple. Drop the directive and the ripple option." }
];

/** Every module an app may import from `openvue/`. */
export const OPENVUE_ALLOWED = [...OPENVUE_PRIMITIVES, ...OPENVUE_PLUMBING].map(entry => entry.module).filter((module, index, all) => all.indexOf(module) === index);

/**
 * The options of `@drwade/eslint-config/primitives` for OpenVue:
 *
 *   import primitives from "@drwade/eslint-config/primitives";
 *   import { OPENVUE_IMPORT_RULE } from "@aadalen/ui/primitives";
 *   export default [...config, ...primitives(OPENVUE_IMPORT_RULE)];
 */
export const OPENVUE_IMPORT_RULE = {
    from: "openvue",
    allowed: OPENVUE_ALLOWED,
    replaced: Object.fromEntries(OPENVUE_REPLACED.map(entry => [entry.module, entry.use])),
    components: Object.fromEntries(OPENVUE_REPLACED.filter(entry => entry.component).map(entry => [entry.component, entry.use])),
    help: "Ask the kit first: it adds the component to @aadalen/ui's primitives.js with a section on design.aadalen.cloud, or builds a pattern for it."
};
