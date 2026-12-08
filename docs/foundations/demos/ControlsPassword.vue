<script setup lang="ts">
import Password from "openvue/password";
import { ref } from "vue";

const passord = ref("");
</script>

<template>
  <div class="flex max-w-sm flex-col gap-2">
    <label
      class="text-sm font-semibold text-text"
      for="demo-passord"
    >Passord</label>
    <Password
      v-model="passord"
      autocomplete="current-password"
      :feedback="false"
      fluid
      input-id="demo-passord"
      toggle-mask
    />
  </div>
</template>
