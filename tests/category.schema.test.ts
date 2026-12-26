import { describe, expect, it } from "vitest";

import { createCategorySchema } from "../src/schemas/category.schema.js"

describe("Create Category schema", () => {
    it("should accept valid category data", () => {
        const result = createCategorySchema.safeParse({
            name: "Alimentação",
            type: "EXPENSE"
        });

        expect(result.success).toBe(true);
    });

    it("should normalize category names", () => {
        const result = createCategorySchema.safeParse({
            name: " Alimentação ",
            type: "EXPENSE"
        });

        expect(result.success).toBe(true);

        if (result.success) {
            expect(result.data.name).toBe("Alimentação");
        }
    });

    it("should reject category names shorter than 3 characters", () => {
        const result = createCategorySchema.safeParse({
            name: "A1",
            type: "EXPENSE"
        });

        expect(result.success).toBe(false);
    });

    it("should reject invalid category types", () => {
        const result = createCategorySchema.safeParse({
            name: "Alimentação",
            type: "TRANSFER"
        });

        expect(result.success).toBe(false);
    });

    it("should reject unexpected properties", () => {
        const result = createCategorySchema.safeParse({
            name: "Alimentação",
            type: "EXPENSE",
            id: "123"
        });

        expect(result.success).toBe(false);
    });
});