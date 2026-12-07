<script setup lang="ts">
import { AppLoader } from "@aadalen/ui";

import logo from "../../../logo/aadalen-pille.svg";
</script>

<template>
  <div class="relative h-56 overflow-hidden">
    <AppLoader
      label="Henter maskinene dine …"
      :logo-src="logo"
    />
  </div>
</template>
