<script setup lang="ts">
import Menu from "primevue/menu";
import { computed, ref } from "vue";
import { useRouter } from "vue-router";

type MenuItemInput = {
    label?: string
    icon?: string
    to?: string
    separator?: boolean
    class?: string
};

type Props = {
    userInitial: string
    userLabel: string
    userEmail?: string
    userImage?: string | null
    signOutLabel: string
    menuItems?: MenuItemInput[]
};

const props = withDefaults(defineProps<Props>(), {
    userEmail: undefined,
    userImage: null,
    menuItems: () => [
        { label: "Profile", icon: "pi pi-user", to: "/profile" },
        { label: "Settings", icon: "pi pi-cog", to: "/settings" },
        { separator: true }
    ]
});

const emit = defineEmits<{
    (event: "toggle"): void
    (event: "navigate"): void
    (event: "signOut"): void
}>();

const router = useRouter();
const menu = ref();

const resolvedMenuItems = computed(() => {
    const mapped = props.menuItems.map(item => {
        if (item.separator) {
            return { separator: true };
        }
        return {
            label: item.label,
            icon: item.icon,
            class: item.class,
            command: () => handleNavigate(item.to)
        };
    });
    return [
        ...mapped,
        {
            label: props.signOutLabel,
            icon: "pi pi-sign-out",
            command: handleSignOut,
            class: "text-status-danger-fg"
        }
    ];
});

function toggle (event: Event) {
    emit("toggle");
    menu.value?.toggle(event);
}

function hide () {
    menu.value?.hide();
}

function handleNavigate (target?: string) {
    emit("navigate");
    if (target) {
        router.push(target);
    }
    hide();
}

function handleSignOut () {
    emit("signOut");
    hide();
}

defineExpose({ toggle, hide });
</script>

<template>
  <div class="relative">
    <button
      aria-haspopup="true"
      class="nav-chip"
      type="button"
      @click="toggle"
    >
      <img
        v-if="userImage"
        alt=""
        class="-ml-1.5 size-6 shrink-0 rounded-full object-cover"
        :src="userImage"
      >
      <span
        v-else
        aria-hidden="true"
        class="-ml-1.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent to-accent-ink text-[10px] font-semibold text-white"
      >{{ userInitial }}</span>
      <span class="max-w-40 truncate">{{ userLabel }}</span>
      <i
        aria-hidden="true"
        class="pi pi-chevron-down text-[10px] text-text-3"
      />
    </button>
    <Menu
      ref="menu"
      :model="resolvedMenuItems"
      popup
    >
      <template #start>
        <div class="px-3 pt-3 pb-2 border-b border-border mb-1">
          <slot name="above">
            <!-- Default identity header — who is signed in, at a glance. -->
            <div class="flex items-center gap-3">
              <img
                v-if="userImage"
                alt=""
                class="size-9 shrink-0 rounded-full object-cover"
                :src="userImage"
              >
              <span
                v-else
                class="flex size-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent to-accent-ink text-sm font-semibold text-white"
              >{{ userInitial }}</span>
              <div class="min-w-0">
                <div class="truncate text-sm font-semibold text-text">
                  {{ userLabel }}
                </div>
                <div
                  v-if="userEmail"
                  class="truncate text-xs text-text-3"
                >
                  {{ userEmail }}
                </div>
              </div>
            </div>
          </slot>
        </div>
      </template>
    </Menu>
  </div>
</template>
