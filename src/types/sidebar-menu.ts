export type SidebarMenuItem = {
    label: string
    route?: string
    url?: string
    target?: string
    icon?: string
    visible?: boolean
    separator?: boolean
    // A collapsible sub-group: renders `label`/`icon` as a toggle header with
    // `children` nested beneath it. The group hides itself when every child is
    // hidden. `defaultOpen` controls the initial expanded state (default true).
    children?: SidebarMenuItem[]
    defaultOpen?: boolean
};
