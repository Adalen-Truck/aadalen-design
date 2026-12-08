<script setup lang="ts">
/**
 * The demo's own router, as an app declares it: the record's route a child of
 * the list's. A memory history, so a click moves the demo and never the site.
 */
import { onServerPrefetch, provide, shallowReactive, type InjectionKey } from "vue";
import {
    createMemoryHistory,
    createRouter,
    routeLocationKey,
    routerKey,
    RouterView,
    routerViewLocationKey,
    START_LOCATION,
    type RouteLocationNormalizedLoaded
} from "vue-router";

import RecordDrawerDemoList from "./RecordDrawerDemoList.vue";
import RecordDrawerDemoMachine from "./RecordDrawerDemoMachine.vue";

const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        {
            path: "/maskiner",
            name: "maskiner",
            component: RecordDrawerDemoList,
            children: [{ path: ":id", name: "maskin", component: RecordDrawerDemoMachine, props: true }]
        },
        { path: "/:rest(.*)*", redirect: "/maskiner" }
    ]
});

// What `app.use(router)` provides, for this demo only.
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

const ready = router.push("/maskiner");
onServerPrefetch(() => ready);
</script>

<template>
  <!-- The page's own frame, as the app shell's <main> pads it. -->
  <div class="flex flex-col p-5">
    <RouterView />
  </div>
</template>
