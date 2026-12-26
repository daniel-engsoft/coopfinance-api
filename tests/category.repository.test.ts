import { describe, expect, it } from "vitest";

import { InMemoryCategoryRepository } from "../src/repositories/in-memory-category.repository.js";

import type { Category } from "../src/domain/category.js";

const createCategory = (
    overrides: Partial<Category> = {}
): Category => ({
    id: "category-1",
    name: "Alimentação",
    type: "EXPENSE",
    createdAt: new Date("2026-12-25T12:00:00.000Z"),
    ...overrides
});

describe("InMemoryCategoryRepository", () => {
    it("should create and retrieve a category", async () => {
        const repository = new InMemoryCategoryRepository();

        const category = createCategory();

        await repository.create(category);

        const result = await repository.findAll();

        expect(result).toHaveLength(1);
        expect(result[0]).toEqual(category);
    });

    it("should find a category by name ignoring case", async () => {
        const repository = new InMemoryCategoryRepository();

        await repository.create(createCategory());

        const result = await repository.findByNameAndType(
            "alimentação",
            "EXPENSE"
        );

        expect(result).not.toBeNull();
        expect(result?.name).toBe("Alimentação");
    });

    it("should return null when the category does not exist", async () => {
        const repository = new InMemoryCategoryRepository();

        const result = await repository.findByNameAndType(
            "Transporte",
            "EXPENSE"
        );

        expect(result).toBeNull();
    });
});