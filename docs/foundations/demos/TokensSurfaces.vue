<template>
  <div class="grid gap-4 md:grid-cols-3">
    <div class="rounded-card border border-border bg-canvas p-4">
      <p class="text-h4 text-text">
        Page
      </p>
      <p class="text-caption text-text-2">
        The grey behind everything.
      </p>
      <p class="font-mono text-xs text-text-3">
        bg-canvas
      </p>
      <div class="mt-4 rounded-card border border-border bg-paper p-4 shadow-card">
        <p class="text-h4 text-text">
          Paper
        </p>
        <p class="text-caption text-text-2">
          What sits on it: a card, a sheet, a popover. The whitest.
        </p>
        <p class="font-mono text-xs text-text-3">
          bg-paper
        </p>
        <div class="mt-4 rounded-control bg-sunken p-3">
          <p class="text-h4 text-text">
            Well
          </p>
          <p class="text-caption text-text-2">
            A step down inside content: a quiet fill, a hover.
          </p>
          <p class="font-mono text-xs text-text-3">
            bg-sunken
          </p>
        </div>
      </div>
    </div>
    <div class="surface-quiet p-5">
      <p class="text-h4 text-text">
        Card
      </p>
      <p class="text-caption text-text-2">
        Paper with a thin border and the card shadow: a list's card.
      </p>
      <p class="font-mono text-xs text-text-3">
        surface-quiet
      </p>
    </div>
    <div class="surface-raised p-5">
      <p class="text-h4 text-text">
        Raised card
      </p>
      <p class="text-caption text-text-2">
        A featured surface, a step above the list.
      </p>
      <p class="font-mono text-xs text-text-3">
        surface-raised
      </p>
    </div>
  </div>
</template>
