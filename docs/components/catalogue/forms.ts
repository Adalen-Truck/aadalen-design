import type { CatalogueEntry } from "../../.vitepress/theme/catalogue";
import CatalogueFormConfirm from "../demos/CatalogueFormConfirm.vue";
import FormConfirmAction from "../demos/FormConfirmAction.vue";
import CatalogueFormDialog from "../demos/CatalogueFormDialog.vue";
import CatalogueFormField from "../demos/CatalogueFormField.vue";
import CatalogueFormLayout from "../demos/CatalogueFormLayout.vue";
import CatalogueFormRichSelect from "../demos/CatalogueFormRichSelect.vue";

export default [
    { name: "FormField", what: "One field of a form: its label, a line of help, and its error.", href: "/components/forms.html#formfield", group: "Forms and dialogs", preview: CatalogueFormField, scale: 0.6 },
    { name: "Form layout", what: "How the fields and buttons of a form are arranged.", href: "/components/forms.html#a-form-laid-out", group: "Forms and dialogs", preview: CatalogueFormLayout, scale: 0.45 },
    { name: "Form in a dialog", what: "A short form that adds one thing without leaving the page.", href: "/components/forms.html#a-form-in-a-dialog", group: "Forms and dialogs", preview: CatalogueFormDialog, scale: 0.45 },
    { name: "ConfirmDialog", what: "The question before deleting or sending something that cannot be taken back.", href: "/components/forms.html#confirmdialog", group: "Forms and dialogs", preview: CatalogueFormConfirm, scale: 0.5 },
    { name: "confirmAction", what: "The same question, asked from code: it runs the action and keeps the dialog open if it fails.", href: "/components/forms.html#asking-from-code", group: "Forms and dialogs", preview: FormConfirmAction, scale: 0.6 },
    { name: "RichSelect", what: "A dropdown of choices with a logo and a line of detail, such as the company in the top bar.", href: "/components/forms.html#richselect", group: "Forms and dialogs", preview: CatalogueFormRichSelect, scale: 0.55 }
] satisfies CatalogueEntry[];
