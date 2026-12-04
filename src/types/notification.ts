export type NotificationItem = {
    id: string
    title: string
    /** Optional secondary line (the notification body). */
    description?: string
    /** Relative or absolute time label, already formatted by the caller. */
    time: string
    /** Whether the notification has been read. Unread items are emphasised. */
    read?: boolean
    /** Optional in-app route to navigate to when the item is activated. */
    link?: string
};
