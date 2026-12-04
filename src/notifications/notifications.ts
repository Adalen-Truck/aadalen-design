import { reactive, readonly } from "vue";

export type NotificationVariant = "info" | "success" | "warning" | "error";

export type Notification = {
    id: string
    title?: string
    message: string
    variant: NotificationVariant
    duration: number
    actionLabel?: string
    onAction?: () => void
};

type NotificationInput = {
    id?: string
    title?: string
    message: string
    variant?: NotificationVariant
    duration?: number
    actionLabel?: string
    onAction?: () => void
};

const state = reactive({
    items: [] as Notification[]
});

const defaultDuration: Record<NotificationVariant, number> = {
    info: 5000,
    success: 4500,
    warning: 7000,
    error: 7000
};

const timeouts = new Map<string, number>();

export function generateRequestId (): string {
    const cryptoRef = globalThis.crypto as Crypto | undefined;
    if (cryptoRef?.randomUUID) {
        return cryptoRef.randomUUID();
    }
    return `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
}

export const notifications = readonly(state.items);

export function notify (input: NotificationInput): string {
    const variant = input.variant ?? "info";
    const duration = input.duration ?? defaultDuration[variant];
    const id = input.id ?? generateRequestId();

    const notification: Notification = {
        id,
        title: input.title,
        message: input.message,
        variant,
        duration,
        actionLabel: input.actionLabel,
        onAction: input.onAction
    };

    state.items.push(notification);

    if (duration > 0) {
        const timeoutId = window.setTimeout(() => dismiss(id), duration);
        timeouts.set(id, timeoutId);
    }

    return id;
}

export function dismiss (id: string): void {
    const index = state.items.findIndex(item => item.id === id);
    if (index >= 0) {
        state.items.splice(index, 1);
    }

    const timeoutId = timeouts.get(id);
    if (timeoutId) {
        window.clearTimeout(timeoutId);
        timeouts.delete(id);
    }
}

export function clearNotifications (): void {
    [...state.items].forEach(item => dismiss(item.id));
}

export function notifySuccess (message: string, title?: string): string {
    return notify({ message, title, variant: "success" });
}

export function notifyWarning (message: string, title?: string): string {
    return notify({ message, title, variant: "warning" });
}

export function notifyError (message: string, title?: string): string {
    return notify({ message, title, variant: "error" });
}

export function notifyInfo (message: string, title?: string): string {
    return notify({ message, title, variant: "info" });
}
