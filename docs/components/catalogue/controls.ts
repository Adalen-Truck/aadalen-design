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
import CatalogueControlsDrawer from "../../foundations/demos/CatalogueControlsDrawer.vue";
import CatalogueControlsMenu from "../../foundations/demos/CatalogueControlsMenu.vue";
import ControlsAutoComplete from "../../foundations/demos/ControlsAutoComplete.vue";
import ControlsBadges from "../../foundations/demos/ControlsBadges.vue";
import ControlsButtonGroup from "../../foundations/demos/ControlsButtonGroup.vue";
import ControlsIconField from "../../foundations/demos/ControlsIconField.vue";
import ControlsListbox from "../../foundations/demos/ControlsListbox.vue";
import ControlsPassword from "../../foundations/demos/ControlsPassword.vue";
import ControlsSelectButton from "../../foundations/demos/ControlsSelectButton.vue";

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
    { name: "Dialog", what: "A box over the page for one short thing.", href: `${page}#dialog`, group: "Forms and dialogs", preview: CatalogueControlsDialog, scale: 0.45 },
    { name: "ButtonGroup", what: "A few actions on the same thing, side by side: print, download, send.", href: `${page}#buttongroup`, group: "Forms and dialogs", preview: ControlsButtonGroup, scale: 0.5 },
    { name: "Password", what: "A password field with an eye to show what was typed.", href: `${page}#password`, group: "Forms and dialogs", preview: ControlsPassword, scale: 0.6 },
    { name: "IconField", what: "A text field with an icon inside it, such as a search.", href: `${page}#iconfield`, group: "Forms and dialogs", preview: ControlsIconField, scale: 0.6 },
    { name: "AutoComplete", what: "A field that suggests as you type: a customer, a machine, a part.", href: `${page}#autocomplete`, group: "Forms and dialogs", preview: ControlsAutoComplete, scale: 0.6 },
    { name: "Listbox", what: "A list that is always open, with its own search, to pick one in a dialog.", href: `${page}#listbox`, group: "Forms and dialogs", preview: ControlsListbox, scale: 0.5 },
    { name: "SelectButton", what: "Two to four options side by side, one of them chosen.", href: `${page}#selectbutton`, group: "Forms and dialogs", preview: ControlsSelectButton, scale: 0.6 },
    { name: "Badge", what: "A small round count beside a label or on an icon.", href: `${page}#badge`, group: "Feedback", preview: ControlsBadges, scale: 0.6 },
    { name: "Menu", what: "A short list of actions that opens from a button.", href: `${page}#menu`, group: "Forms and dialogs", preview: CatalogueControlsMenu, scale: 0.55 },
    { name: "Drawer", what: "A panel from the right edge with the details of one thing.", href: `${page}#drawer`, group: "Record pages", preview: CatalogueControlsDrawer, scale: 0.5 }
] satisfies CatalogueEntry[];
