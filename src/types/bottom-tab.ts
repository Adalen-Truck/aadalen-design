export type TabItem = {
    /** Stable identifier used for active-state matching. */
    key: string
    label: string
    /** Accessible name when the label alone says too little (a name, like the
        assistant's "Ada"). It must contain the label (WCAG 2.5.3). */
    ariaLabel?: string
    /** PrimeIcons class, e.g. "pi pi-home". */
    icon: string
    /** Named route to navigate to when this tab has no custom action. */
    route?: string
    /** When true, selecting the tab triggers a custom action (e.g. open More) instead of routing. */
    action?: boolean
};
