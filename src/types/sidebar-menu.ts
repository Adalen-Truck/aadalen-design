export type SidebarMenuItem = {
    label: string
    route?: string
    url?: string
    target?: string
    icon?: string
    visible?: boolean
    separator?: boolean
    // A count beside the label, such as the open items behind a link. Shown
    // only when it is set and not 0: a zero is no news. Route links only.
    badge?: number | string
    // A collapsible sub-group: renders `label`/`icon` as a toggle header with
    // `children` nested beneath it. The group hides itself when every child is
    // hidden. `defaultOpen` controls the initial expanded state (default true).
    children?: SidebarMenuItem[]
    defaultOpen?: boolean
};
