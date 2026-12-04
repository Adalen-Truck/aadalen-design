import type { InjectionKey, Ref } from "vue";

export type DetailFactsLayout = "stack" | "rows" | "grid";

/** DetailFacts tells its DetailFact children which layout they are in. */
export const DETAIL_FACTS_LAYOUT: InjectionKey<Ref<DetailFactsLayout>> = Symbol("DetailFactsLayout");
