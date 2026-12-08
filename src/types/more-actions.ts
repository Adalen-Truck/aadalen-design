/** One of a page's secondary actions in MoreActions (OpenVue's menu item shape). */
export type MoreActionsItem = {
    label: string
    icon?: string
    command?: () => void
    url?: string
    target?: string
    disabled?: boolean
    /** A destructive action («Slett»): pass the status red's text class. */
    class?: string
};
