<script setup lang="ts">
import Button from "openvue/button";
import Checkbox from "openvue/checkbox";
import DatePicker from "openvue/datepicker";
import InputText from "openvue/inputtext";
import Select from "openvue/select";
import Textarea from "openvue/textarea";
import { computed, reactive, ref, watch } from "vue";

import { FormField, notifySuccess } from "@aadalen/ui";

type Maskin = { id: string; kunde: string; modell: string; serienr: string };

const kunder = [
    { id: "bygg", navn: "Bygg & Anlegg AS" },
    { id: "trelast", navn: "Nordfjord Trelast AS" },
    { id: "logistikk", navn: "Hamar Logistikk AS" }
];
const maskiner: Maskin[] = [
    { id: "m1", kunde: "bygg", modell: "Linde H25", serienr: "H2X391E01234" },
    { id: "m2", kunde: "bygg", modell: "Genie GS-1932", serienr: "GS3016A-77812" },
    { id: "m3", kunde: "trelast", modell: "Linde R14 skyvemaster", serienr: "R14X115K00871" },
    { id: "m4", kunde: "logistikk", modell: "Toyota Traigo 48", serienr: "8FBE15-30442" }
];
const typer = ["Reparasjon", "Periodisk service", "Sakkyndig kontroll"];

const tom = () => ({ kunde: "bygg", maskin: "", type: "Reparasjon", dato: undefined as Date | undefined, kontakt: "Kari Nordby", telefon: "", beskrivelse: "", starStille: false });
const values = reactive(tom());

// As the apps' useForm: validate on submit, then on every change until the form is valid.
const forsokt = ref(true);
function valider () {
    return {
        maskin: values.maskin ? undefined : "Velg maskinen som skal ha service.",
        telefon: /^\+?[\d ]{8,}$/.test(values.telefon.trim()) ? undefined : "Skriv inn et telefonnummer med minst 8 siffer.",
        beskrivelse: values.beskrivelse.trim() ? undefined : "Beskriv hva som er feil, så teknikeren tar med riktige deler."
    };
}
const errors = computed(() => (forsokt.value ? valider() : {}));
watch(() => values.kunde, () => { values.maskin = ""; });

const kundensMaskiner = computed(() => maskiner.filter(m => m.kunde === values.kunde));
const lagrer = ref(false);

async function lagre () {
    forsokt.value = true;
    if (Object.values(valider()).some(Boolean)) return;
    lagrer.value = true;
    await new Promise(resolve => setTimeout(resolve, 900));
    lagrer.value = false;
    notifySuccess("Serviceordre 40213 er opprettet.");
    nullstill();
}

function nullstill () {
    Object.assign(values, tom());
    forsokt.value = false;
}
</script>

<template>
  <form
    class="mx-auto max-w-3xl rounded-card border border-border bg-paper shadow-card"
    novalidate
    @submit.prevent="lagre"
  >
    <header class="border-b border-border px-6 py-4 mobile:px-4">
      <h3 class="mt-0 text-h3 text-text">
        Ny serviceordre
      </h3>
      <p class="mt-0.5 text-sm text-text-2">
        Teknikeren får ordren på telefonen når den er opprettet.
      </p>
    </header>

    <div class="flex flex-col gap-4 px-6 py-5 mobile:px-4">
      <div class="grid gap-4 sm:grid-cols-2">
        <FormField
          id="so-kunde"
          v-slot="field"
          label="Kunde"
        >
          <Select
            v-model="values.kunde"
            :aria-labelledby="field.labelId"
            option-label="navn"
            option-value="id"
            :options="kunder"
          />
        </FormField>
        <FormField
          id="so-maskin"
          v-slot="field"
          :error="errors.maskin"
          label="Maskin"
        >
          <Select
            v-model="values.maskin"
            :aria-describedby="field.describedBy"
            :aria-labelledby="field.labelId"
            :invalid="field.invalid"
            option-label="modell"
            option-value="id"
            :options="kundensMaskiner"
            placeholder="Velg maskin"
          >
            <template #option="{ option }">
              <span class="flex w-full items-baseline justify-between gap-3">
                <span>{{ option.modell }}</span>
                <span class="font-mono text-xs text-text-3">{{ option.serienr }}</span>
              </span>
            </template>
          </Select>
        </FormField>
        <FormField
          id="so-type"
          v-slot="field"
          label="Type arbeid"
        >
          <Select
            v-model="values.type"
            :aria-labelledby="field.labelId"
            :options="typer"
          />
        </FormField>
        <FormField
          id="so-dato"
          v-slot="field"
          hint="La stå tom for første ledige dag."
          label="Ønsket dato"
        >
          <DatePicker
            v-model="values.dato"
            :aria-describedby="field.describedBy"
            date-format="dd.mm.yy"
            icon-display="input"
            input-id="so-dato"
            :min-date="new Date()"
            placeholder="dd.mm.åååå"
            show-icon
          />
        </FormField>
        <FormField
          id="so-kontakt"
          label="Kontaktperson på stedet"
        >
          <InputText
            id="so-kontakt"
            v-model="values.kontakt"
            autocomplete="name"
          />
        </FormField>
        <FormField
          id="so-telefon"
          v-slot="field"
          :error="errors.telefon"
          label="Telefon"
        >
          <InputText
            id="so-telefon"
            v-model="values.telefon"
            :aria-describedby="field.describedBy"
            autocomplete="tel"
            :invalid="field.invalid"
            type="tel"
          />
        </FormField>
      </div>

      <FormField
        id="so-beskrivelse"
        v-slot="field"
        :error="errors.beskrivelse"
        hint="Hva er feil, og når oppstod det?"
        label="Beskrivelse"
      >
        <Textarea
          id="so-beskrivelse"
          v-model="values.beskrivelse"
          :aria-describedby="field.describedBy"
          auto-resize
          :invalid="field.invalid"
          rows="3"
        />
      </FormField>

      <div class="flex items-center gap-2">
        <Checkbox
          v-model="values.starStille"
          binary
          input-id="so-star-stille"
        />
        <label
          class="text-sm text-text"
          for="so-star-stille"
        >Maskinen står stille, og kunden venter på den</label>
      </div>
    </div>

    <footer class="flex justify-end gap-2 border-t border-border px-6 py-4 mobile:px-4">
      <Button
        label="Avbryt"
        severity="secondary"
        type="button"
        variant="text"
        @click="nullstill"
      />
      <Button
        label="Opprett serviceordre"
        :loading="lagrer"
        type="submit"
      />
    </footer>
  </form>
</template>
