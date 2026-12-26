
import { describe, expect, it } from "vitest";

import { CategoryService } from "../src/services/category.service.js";
import { InMemoryCategoryRepository } from "../src/repositories/in-memory-category.repository.js";

describe("CategoryService", () => {
    it("should create a category successfully", async () => {
        const repository = new InMemoryCategoryRepository();
        const service = new CategoryService(repository);

        const category = await service.create({
            name: "Alimentação",
            type: "EXPENSE"
        });

        expect(category.id).toBeTruthy();
        expect(category.name).toBe("Alimentação");
        expect(category.type).toBe("EXPENSE");
        expect(category.createdAt).toBeInstanceOf(Date);
    });

    it("should reject duplicate categories ignoring case", async () => {
        const repository = new InMemoryCategoryRepository();
        const service = new CategoryService(repository);

        await service.create({
            name: "Alimentação",
            type: "EXPENSE"
        });

        await expect(
            service.create({
                name: "alimentação",
                type: "EXPENSE"
            })
        ).rejects.toMatchObject({
            statusCode: 409,
            message: "Category already exists"
        });
    });

    it("should allow the same name with a different category type", async () => {
        const repository = new InMemoryCategoryRepository();
        const service = new CategoryService(repository);

        await service.create({
            name: "Investimentos",
            type: "EXPENSE"
        });

        const category = await service.create({
            name: "Investimentos",
            type: "INCOME"
        });

        expect(category.name).toBe("Investimentos");
        expect(category.type).toBe("INCOME");
    });

    it("should list all registered categories", async () => {
        const repository = new InMemoryCategoryRepository();
        const service = new CategoryService(repository);

        await service.create({
            name: "Alimentação",
            type: "EXPENSE"
        });

        await service.create({
            name: "Salário",
            type: "INCOME"
        });

        const categories = await service.findAll();

        expect(categories).toHaveLength(2);
    });
});
