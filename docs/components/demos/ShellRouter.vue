<script setup lang="ts">
/**
 * Not part of any example: the demos' own router. A memory history of their
 * own, so a click in a demo moves the demo (its sidebar, its crumbs, its
 * More sheet) and never the site around it. An app has its real router.
 */
import { onServerPrefetch, provide, shallowReactive, type InjectionKey } from "vue";
import {
    createMemoryHistory,
    createRouter,
    routeLocationKey,
    routerKey,
    routerViewLocationKey,
    START_LOCATION,
    type RouteLocationNormalizedLoaded
} from "vue-router";

const props = defineProps<{
    /** The demo's page: the path its sidebar or dock starts on. */
    start: string
}>();

const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: "/:path(.*)*", component: { render: () => null } }]
});

// What `app.use(router)` provides, for this subtree only.
const route = {} as Record<string, unknown>;
for (const key of Object.keys(START_LOCATION)) {
    Object.defineProperty(route, key, {
        get: () => (router.currentRoute.value as unknown as Record<string, unknown>)[key],
        enumerable: true
    });
}
provide(routerKey, router);
provide(routeLocationKey as InjectionKey<unknown>, shallowReactive(route));
provide(routerViewLocationKey as InjectionKey<unknown>, router.currentRoute as unknown as RouteLocationNormalizedLoaded);

const ready = router.push(props.start);
onServerPrefetch(() => ready);
</script>

<template>
  <slot />
</template>
