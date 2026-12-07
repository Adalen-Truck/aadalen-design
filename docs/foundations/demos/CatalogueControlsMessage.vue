<script setup lang="ts">
import Message from "openvue/message";
</script>

<template>
  <div class="flex flex-col gap-3 rounded-card bg-paper p-5">
    <Message severity="error">
      Serviceordren ble ikke lagret. Prøv igjen om litt.
    </Message>
    <Message severity="info">
      Kontaktpersonen får en invitasjon.
    </Message>
  </div>
</template>
