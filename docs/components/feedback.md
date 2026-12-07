---
title: Feedback
description: How a page tells the reader something — a callout, an empty state, a notification, the loader — and which one fits.
---

<script setup>
import CalloutTones from "./demos/CalloutTones.vue";
import EmptyStates from "./demos/EmptyStates.vue";
import Notifications from "./demos/Notifications.vue";
import Loader from "./demos/Loader.vue";
</script>

## Which one

| The page has to say… | Use |
| --- | --- |
| Something the reader should see on this page, and that stays: an answer that has arrived, what a mode is for, a step they must take | `Callout` |
| That a list or a section has nothing in it, or could not be loaded | `EmptyState` |
| That something they just did worked (or failed), and then get out of the way | a notification (`notify…`) |
| That the app itself is starting | `AppLoader` |
| That one field is wrong | the field's own error (`FormField`, see [Forms](./forms.html)), never a callout |

## Callout

The one tinted box the flat layout allows outside a list. `tone` picks the
status pair: `info` (the default) informs, `ok` is good news, `warn` is
something the reader must do, `danger` something that failed, and `neutral`
a quiet hint. `title` is one short bold line, the body one or two sentences,
and `#action` holds at most one or two small controls.

<Demo title="The five tones" surface="paper">
  <CalloutTones />
</Demo>

::: details Source

<<< ./demos/CalloutTones.vue

:::

::: tip Do
Announce a callout that appears because of something the reader did:
`role="status"` goes to its root.
:::

::: danger Don't
Nest a callout in a card, stack several, use one for a form error or for an
empty list, or box a section with it.
:::

## Empty state

Two variants for two situations. **Default**, for a list that is really
empty or failed to load: an icon, a title that names the state ("Ingen
maskiner ennå"), one sentence that says what will appear here and how, and
at most one action, the first step. **Quiet**, for "nothing matches these
filters": one muted line and a way out, because it happens all the time while
typing and must not look like the end of the road.

`framed` puts the default variant on the list's own card surface, in the slot
the list would fill. Leave it off inside a card or a detail section.

<Demo title="Empty, failed, and nothing matches">
  <EmptyStates />
</Demo>

::: details Source

<<< ./demos/EmptyStates.vue

:::

::: tip Do
Make the action a primary button when it is the first step, and a secondary
one when it is a retry.
:::

## Notifications

A notification confirms what the reader just did and leaves by itself:
4.5 seconds for a success, 7 for a warning or an error. It sits bottom-right
on a desktop, clear of a dialog's buttons, and bottom-centre on a phone, near
the thumb. Call `notify()` from anywhere; the app mounts `NotificationsHost`
once, in its layout.

<Demo title="Press one">
  <Notifications />
</Demo>

::: details Source

<<< ./demos/Notifications.vue

:::

::: tip Do
Offer `actionLabel` / `onAction` ("Angre") for an action that can be undone,
instead of asking "are you sure?" first.
:::

::: danger Don't
Put something the reader must act on in a notification: it disappears. That
is a callout.
:::

## App loader

The logo, pulsing, over the whole screen while the app starts. It covers
the viewport; here it is held inside the frame.

<Demo title="Starting" flush>
  <Loader />
</Demo>

::: details Source

<<< ./demos/Loader.vue

:::
