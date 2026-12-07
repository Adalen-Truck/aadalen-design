<script setup lang="ts">
import Button from "openvue/button";

import { notify, notifyError, notifySuccess } from "@aadalen/ui";
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <Button
      label="Lagret"
      severity="secondary"
      @click="notifySuccess('Endringene er lagret.')"
    />
    <Button
      label="Med angre"
      severity="secondary"
      @click="notify({ message: 'Maskinen er fjernet fra listen.', actionLabel: 'Angre', onAction: () => notifySuccess('Maskinen er tilbake.') })"
    />
    <Button
      label="Feil"
      severity="secondary"
      @click="notifyError('Prøv igjen om litt.', 'Kunne ikke lagre')"
    />
  </div>
</template>
