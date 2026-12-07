import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueControlsButton from "../../foundations/demos/CatalogueControlsButton.vue";
import CatalogueControlsDialog from "../../foundations/demos/CatalogueControlsDialog.vue";
import CatalogueControlsMessage from "../../foundations/demos/CatalogueControlsMessage.vue";
import CatalogueControlsPopover from "../../foundations/demos/CatalogueControlsPopover.vue";
import CatalogueControlsSelect from "../../foundations/demos/CatalogueControlsSelect.vue";
import CatalogueControlsTabs from "../../foundations/demos/CatalogueControlsTabs.vue";
import CatalogueControlsTag from "../../foundations/demos/CatalogueControlsTag.vue";
import CatalogueControlsText from "../../foundations/demos/CatalogueControlsText.vue";
import CatalogueControlsToggles from "../../foundations/demos/CatalogueControlsToggles.vue";

const page = "/foundations/controls.html";

export default [
    { name: "Button", what: "Petrol for the main action, grey or outlined for the others, red only for deleting.", href: `${page}#button`, group: "Forms and dialogs", preview: CatalogueControlsButton, scale: 0.6 },
    { name: "InputText and InputNumber", what: "A field for text, a number or an amount in kroner.", href: `${page}#text-and-number-fields`, group: "Forms and dialogs", preview: CatalogueControlsText, scale: 0.6 },
    { name: "Select and DatePicker", what: "Pick one from a list, or a date or a period.", href: `${page}#select-and-datepicker`, group: "Forms and dialogs", preview: CatalogueControlsSelect, scale: 0.6 },
    { name: "Checkbox, RadioButton, ToggleSwitch", what: "Choose several, choose one, or switch something on or off.", href: `${page}#checkbox-radio-button-and-toggle`, group: "Forms and dialogs", preview: CatalogueControlsToggles, scale: 0.6 },
    { name: "Tag", what: "A small coloured label for a status: «Ledig», «Kontroll forfalt».", href: `${page}#tag`, group: "Forms and dialogs", preview: CatalogueControlsTag, scale: 0.6 },
    { name: "Message", what: "A note inside a form or a dialog, such as why saving failed.", href: `${page}#message`, group: "Forms and dialogs", preview: CatalogueControlsMessage, scale: 0.6 },
    { name: "Tabs", what: "The sections of one record, shown one at a time.", href: `${page}#tabs`, group: "Forms and dialogs", preview: CatalogueControlsTabs, scale: 0.6 },
    { name: "Popover", what: "A small panel of facts or actions next to the button that opened it.", href: `${page}#popover`, group: "Forms and dialogs", preview: CatalogueControlsPopover, scale: 0.55 },
    { name: "Dialog", what: "A box over the page for one short thing.", href: `${page}#dialog`, group: "Forms and dialogs", preview: CatalogueControlsDialog, scale: 0.45 }
] satisfies CatalogueEntry[];
