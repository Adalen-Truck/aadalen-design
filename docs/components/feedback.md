---
title: Feedback
description: How a screen tells the reader something — a message on the page, an empty list, a quick confirmation, the start-up screen.
---

<script setup>
import CalloutTones from "./demos/CalloutTones.vue";
import EmptyStates from "./demos/EmptyStates.vue";
import Notifications from "./demos/Notifications.vue";
import Loader from "./demos/Loader.vue";
</script>

| The screen has to say… | Use |
| --- | --- |
| Something to see and act on, that stays on the page | [Callout](#callout) |
| That a list is empty, or could not be loaded | [Empty state](#empty-state) |
| That what you just did worked, then get out of the way | [Notification](#notifications) |
| That the app is starting | [App loader](#app-loader) |
| That data is on its way, or work is under way | [Loading states](./loading.html) |
| That one field in a form is wrong | the field's own message, see [Forms](./forms.html) |

## Callout

<Demo surface="paper">
  <CalloutTones />
</Demo>

A tinted box for something the reader should see on this page: an answer
that has arrived, a step they must take, something that failed.

**When to use**
- News about this record: «Budet ditt er akseptert».
- A step only the reader can take: «Signer leieavtalen».

**Rules**
- Pick the colour by meaning: blue informs, green is good news, yellow asks
  the reader to act, red says something failed, grey is a quiet hint.
- One short bold line, then one or two sentences.
- At most one small button or link inside.
- One callout at a time, never inside a card.

::: danger Don't
Use a callout for an empty list or a wrong field. Those have their own
parts, below and on [Forms](./forms.html).
:::

::: details For developers

```ts
import { Callout } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `tone` | `info` (default), `ok`, `warn`, `danger`, `neutral` |
| `title` | The bold line |
| `icon` | A PrimeIcons class instead of the tone's own, or `false` for none |

The default slot is the body; `#action` holds the button or link. A callout
that appears because of something the reader did is announced: pass
`role="status"`.

<<< ./demos/CalloutTones.vue

:::

## Empty state

<Demo>
  <EmptyStates />
</Demo>

What a list shows when it has nothing to show. Two kinds: a full one when
the list is really empty or failed to load, and a quiet one-liner when the
reader's search or filters match nothing.

**When to use**
- Nothing exists yet: «Ingen maskiner ennå».
- The list failed to load: «Noe gikk galt», with «Prøv igjen».
- A search or filter matches nothing: the quiet line, with a way out.

**Rules**
- The title names the state; the sentence says what will appear and how.
- At most one button: the first step, or «Prøv igjen».
- "Nothing matches" is always the quiet kind: it happens all the time while
  typing and must not look like a dead end.

::: details For developers

```ts
import { EmptyState } from "@aadalen/ui";
```

| Prop | What it does |
| --- | --- |
| `title`, `description`, `icon` | The text and the icon well (description and icon are ignored when quiet) |
| `tone` | `neutral` (default) or `error` |
| `variant` | `default` or `quiet` |
| `framed` | On the list cards' surface, in the slot the list would fill. Off inside a card |
| `action-label`, `action-icon`, `@action` | The standard button; the `#action` slot replaces it |

<<< ./demos/EmptyStates.vue

:::

## Notifications

<Demo>
  <Notifications />
</Demo>

A small message that confirms what the reader just did and leaves by
itself, bottom-right on a computer and bottom-centre on a phone. Press the
buttons above.

**When to use**
- Something saved, sent or removed.
- An action that can be undone: offer «Angre» in the message instead of
  asking "are you sure?" first.

**Rules**
- One short sentence.
- Never anything the reader must act on: it disappears. That is a callout.

::: details For developers

```ts
import { notify, notifySuccess, notifyError } from "@aadalen/ui";

notifySuccess("Endringene er lagret.");
notify({ message: "Maskinen er fjernet.", actionLabel: "Angre", onAction: undo });
```

The app mounts `NotificationsHost` once, in its layout. A success stays 4.5
seconds, a warning or an error 7.

<<< ./demos/Notifications.vue

:::

## App loader

<Demo flush>
  <Loader />
</Demo>

The logo, pulsing, over the whole screen while the app starts. It covers the
screen; here it is held inside the frame.

::: details For developers

```ts
import { AppLoader } from "@aadalen/ui";
```

`logo-src` is the app's own logo file; `label` an optional line under it.

<<< ./demos/Loader.vue

:::
