<script setup lang="ts">
import Button from "openvue/button";
import Dialog from "openvue/dialog";
import InputText from "openvue/inputtext";
import Message from "openvue/message";
import { computed, reactive, ref } from "vue";

import { FormField, notifySuccess } from "@aadalen/ui";

const synlig = ref(false);
const tom = () => ({ navn: "", epost: "", telefon: "" });
const values = reactive(tom());
const forsokt = ref(false);
const lagrer = ref(false);
const feil = ref<string>();
let forsteGang = true;

function valider () {
    return {
        navn: values.navn.trim() ? undefined : "Skriv inn navnet.",
        epost: /^\S+@\S+\.\S+$/.test(values.epost.trim()) ? undefined : "Skriv inn en hel e-postadresse."
    };
}
const errors = computed(() => (forsokt.value ? valider() : {}));

async function lagre () {
    forsokt.value = true;
    if (Object.values(valider()).some(Boolean)) return;
    feil.value = undefined;
    lagrer.value = true;
    await new Promise(resolve => setTimeout(resolve, 800));
    lagrer.value = false;
    // The first save fails, to show where a failure goes: at the top of the form, which stays open.
    if (forsteGang) {
        forsteGang = false;
        feil.value = "Kontaktpersonen ble ikke lagret. Prøv igjen om litt.";
        return;
    }
    notifySuccess(`${values.navn} er lagt til.`);
    lukk();
}

function lukk () {
    synlig.value = false;
    Object.assign(values, tom());
    forsokt.value = false;
    feil.value = undefined;
}
</script>

<template>
  <div class="flex items-center justify-between gap-4 rounded-card border border-border bg-paper px-5 py-4">
    <div>
      <p class="font-semibold text-text">
        Kontaktpersoner
      </p>
      <p class="text-sm text-text-2">
        Bygg & Anlegg AS · 3 personer
      </p>
    </div>
    <Button
      icon="pi pi-plus"
      label="Legg til kontaktperson"
      severity="secondary"
      variant="outlined"
      @click="synlig = true"
    />
  </div>

  <Dialog
    :breakpoints="{ '640px': '94vw' }"
    :draggable="false"
    header="Legg til kontaktperson"
    modal
    :style="{ width: '32rem' }"
    :visible="synlig"
    @update:visible="lukk"
  >
    <form
      id="ny-kontakt"
      class="flex flex-col gap-4"
      novalidate
      @submit.prevent="lagre"
    >
      <Message
        v-if="feil"
        severity="error"
      >
        {{ feil }}
      </Message>
      <FormField
        id="kontakt-navn"
        v-slot="field"
        :error="errors.navn"
        label="Navn"
      >
        <InputText
          id="kontakt-navn"
          v-model="values.navn"
          :aria-describedby="field.describedBy"
          autocomplete="off"
          :invalid="field.invalid"
        />
      </FormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField
          id="kontakt-epost"
          v-slot="field"
          :error="errors.epost"
          hint="Ordrebekreftelser går hit."
          label="E-post"
        >
          <InputText
            id="kontakt-epost"
            v-model="values.epost"
            :aria-describedby="field.describedBy"
            autocomplete="off"
            :invalid="field.invalid"
            type="email"
          />
        </FormField>
        <FormField
          id="kontakt-telefon"
          label="Telefon"
        >
          <InputText
            id="kontakt-telefon"
            v-model="values.telefon"
            autocomplete="off"
            type="tel"
          />
        </FormField>
      </div>
    </form>
    <template #footer>
      <Button
        label="Avbryt"
        severity="secondary"
        variant="text"
        @click="lukk"
      />
      <Button
        form="ny-kontakt"
        label="Legg til"
        :loading="lagrer"
        type="submit"
      />
    </template>
  </Dialog>
</template>
