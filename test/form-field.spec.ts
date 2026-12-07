import { describe, expect, it } from "vitest";

import { formFieldDescribedBy, formFieldIds } from "../src/components/form-field";

describe("FormField", () => {
    it("names its parts after the control's id", () => {
        expect(formFieldIds("navn")).toEqual({ label: "navn-label", hint: "navn-hint", error: "navn-error" });
    });

    it("describes the control by the hint, then the error, of those that are shown", () => {
        expect(formFieldDescribedBy("navn", { hint: "Fullt navn", error: "Skriv inn navnet." })).toBe("navn-hint navn-error");
        expect(formFieldDescribedBy("navn", { error: "Skriv inn navnet." })).toBe("navn-error");
        expect(formFieldDescribedBy("navn", { hint: "Fullt navn" })).toBe("navn-hint");
    });

    it("leaves aria-describedby off when there is nothing to point at", () => {
        expect(formFieldDescribedBy("navn", {})).toBeUndefined();
        expect(formFieldDescribedBy("navn", { hint: "", error: "" })).toBeUndefined();
    });
});
