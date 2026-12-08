import { reactive, readonly } from "vue";

/**
 * The question before something hard to take back, asked from code: the
 * counterpart of notify() for ConfirmDialog. The app mounts ConfirmHost once;
 * any page, store or composable calls confirmAction() and awaits the answer.
 *
 *   const done = await confirmAction({
 *       header: "Slett serviceordre 40213?",
 *       message: "Ordren og timene på den slettes. Det kan ikke angres.",
 *       confirmLabel: "Slett",
 *       danger: true,
 *       action: () => deleteOrder.mutateAsync(id)
 *   });
 *
 * With `action`, the dialog runs it: the button spins, the dialog closes once
 * it has worked, and a failure shows in the dialog, which stays open so the
 * reader can try again or cancel. Without it, the answer is all it gives.
 *
 * A page that needs more than a sentence in the body (a list, a field) uses
 * the ConfirmDialog component itself.
 */
export type ConfirmRequest = {
    /** The question: «Slett ansatt?». */
    header: string
    /** What will happen, in a sentence or two. */
    message?: string
    /** The action's own name: «Slett», «Send tilbud»; never «OK» or «Ja». */
    confirmLabel: string
    /** Destroying something: the action's button is the muted red. */
    danger?: boolean
    /** Cancel's label, when the app's `UI_LABELS.cancel` will not do. */
    cancelLabel?: string
    /** The action. Its promise rejecting keeps the dialog open with the error. */
    action?: () => unknown
};

export type PendingConfirm = ConfirmRequest & {
    id: number
    loading: boolean
    error?: string
    /** Settles the request: true once confirmed (and the action has worked), false when cancelled. */
    settle: (confirmed: boolean) => void
};

const state = reactive({ queue: [] as PendingConfirm[] });
let nextId = 1;

/** The requests waiting, the first one shown. Read by ConfirmHost. */
export const pendingConfirms = readonly(state.queue);

/** Asks; resolves true once confirmed and the action has worked, false when cancelled. */
export function confirmAction (request: ConfirmRequest): Promise<boolean> {
    return new Promise(resolve => {
        state.queue.push({ ...request, id: nextId++, loading: false, error: undefined, settle: resolve });
    });
}

/** The request being shown, by id, writable: only ConfirmHost calls these. */
function find (id: number): PendingConfirm | undefined {
    return state.queue.find(item => item.id === id);
}

/**
 * Runs the shown request's action. Returns whether the dialog may close:
 * false while it still runs (a second press) or when it failed.
 */
export async function runConfirm (id: number, describeError: (error: unknown) => string): Promise<boolean> {
    const item = find(id);
    if (!item || item.loading) return false;
    if (!item.action) {
        item.settle(true);
        return true;
    }
    item.loading = true;
    item.error = undefined;
    try {
        await item.action();
    } catch (error) {
        item.loading = false;
        item.error = describeError(error);
        return false;
    }
    item.loading = false;
    item.settle(true);
    return true;
}

/** The reader cancelled. Ignored while the action runs: its outcome decides. */
export function cancelConfirm (id: number): boolean {
    const item = find(id);
    if (!item || item.loading) return false;
    item.settle(false);
    return true;
}

/** Drops a settled request once its dialog has closed, so the next one shows. */
export function releaseConfirm (id: number): void {
    const index = state.queue.findIndex(item => item.id === id);
    if (index >= 0) state.queue.splice(index, 1);
}

/** Answers every waiting question with false and drops them: on signing out, or between tests. */
export function clearConfirms (): void {
    for (const item of state.queue.splice(0)) item.settle(false);
}
