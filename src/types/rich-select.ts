/**
 * One choice in a RichSelect, or a rich row in an OptionPickerSheet: a key, a
 * title, and what is drawn around it. An app passes its own records mapped to
 * this shape; extra fields ride along to the `#option` slot.
 */
export type RichSelectOption = {
    /** The key: what `v-model` holds while this option is chosen. */
    value: string
    /** The title, and what typeahead matches. */
    label: string
    /** A muted second line: «Org: 988509795 · 19 ansatte». */
    description?: string
    /** A logo or a picture to lead the row; wins over `initials`. */
    image?: string | null
    /** Two letters in a dark tile, for an option without an image. */
    initials?: string
    /** Shown, but cannot be chosen. */
    disabled?: boolean
};
