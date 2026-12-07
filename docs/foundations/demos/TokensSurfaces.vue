<template>
  <div class="grid gap-4 md:grid-cols-3">
    <div class="rounded-card border border-border bg-canvas p-4">
      <p class="text-h4 text-text">
        canvas
      </p>
      <p class="text-caption text-text-2">
        The page behind everything.
      </p>
      <div class="mt-4 rounded-card border border-border bg-paper p-4 shadow-card">
        <p class="text-h4 text-text">
          paper
        </p>
        <p class="text-caption text-text-2">
          Raised content: a card, a sheet, a popover. The whitest.
        </p>
        <div class="mt-4 rounded-control bg-sunken p-3">
          <p class="text-h4 text-text">
            sunken
          </p>
          <p class="text-caption text-text-2">
            A recessed well inside content, a quiet fill, a hover.
          </p>
        </div>
      </div>
    </div>
    <div class="surface-quiet p-5">
      <p class="text-h4 text-text">
        surface-quiet
      </p>
      <p class="text-caption text-text-2">
        A list's card: paper, hairline border, the card shadow.
      </p>
    </div>
    <div class="surface-raised p-5">
      <p class="text-h4 text-text">
        surface-raised
      </p>
      <p class="text-caption text-text-2">
        A featured surface that sits a step above the list.
      </p>
    </div>
  </div>
</template>
