/** An OpenVue component an app imports itself (primitives.js). */
export interface OpenVuePrimitive {
    /** The module after `openvue/`: "button" for `import Button from "openvue/button"`. */
    module: string
    /** The component's name: "Button". */
    name: string
    /** Its section on the design site: "/foundations/controls#button". */
    docs: string
    /** Where its Ådalen look comes from. */
    look: "preset" | "theme.css" | "tokens"
}

/** An OpenVue module that draws nothing: a plugin, a service, a type. */
export interface OpenVuePlumbing {
    module: string
    why: string
}

/** An OpenVue module the kit replaces; `use` is what to take instead. */
export interface OpenVueReplaced {
    module: string
    /** The tag it draws, for apps that register or auto-import components: "Toast". */
    component?: string
    use: string
}

/** The options of `@drwade/eslint-config/primitives`. */
export interface PrimitiveImportRule {
    /** The package: "openvue". */
    from: string
    /** The modules under it an app may import. */
    allowed: readonly string[]
    /** Module → what to use instead. */
    replaced: Readonly<Record<string, string>>
    /** Template tag → what to use instead, for components no import shows. */
    components: Readonly<Record<string, string>>
    /** Said after the message for a module in neither list. */
    help: string
}

export declare const OPENVUE_PRIMITIVES: readonly OpenVuePrimitive[];
export declare const OPENVUE_PLUMBING: readonly OpenVuePlumbing[];
export declare const OPENVUE_REPLACED: readonly OpenVueReplaced[];
export declare const OPENVUE_ALLOWED: readonly string[];
export declare const OPENVUE_IMPORT_RULE: PrimitiveImportRule;
