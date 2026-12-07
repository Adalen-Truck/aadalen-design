<script setup lang="ts">
import Message from "openvue/message";
</script>

<template>
  <div class="flex max-w-xl flex-col gap-3">
    <Message severity="error">
      Serviceordren ble ikke lagret. Prøv igjen om litt.
    </Message>
    <Message severity="info">
      Ingen bruker har denne adressen ennå. Kontaktpersonen får en invitasjon.
    </Message>
    <Message severity="success">
      Kari Nordby har allerede en bruker, og knyttes til kunden.
    </Message>
    <Message severity="warn">
      Maskinen har ikke vært på service på 14 måneder. Bestill årskontroll.
    </Message>
    <Message
      severity="error"
      size="small"
      variant="simple"
    >
      Skriv inn et telefonnummer med minst 8 siffer.
    </Message>
  </div>
</template>
