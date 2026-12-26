import type { Category, CategoryType } from "../domain/category.js";

import type { CategoryRepository } from "./category.repository.js";

export class InMemoryCategoryRepository implements CategoryRepository {

    private readonly categories: Category[] = [];

    async findAll(): Promise<Category[]> {
        return this.categories.map((category) => ({
            ...category,
            createdAt: new Date(category.createdAt)
        }));
    }

    async findByNameAndType(
        name: string, 
        type: CategoryType
    ): Promise<Category | null> {
        
        const normalizedName = name
            .trim()
            .toLocaleLowerCase("pt-BR");

        const category = this.categories.find((item) => {
            return (
                item.name.toLocaleLowerCase("pt-BR") === normalizedName
                && item.type === type
            );
        });

        if (!category) {
            return null;
        }

        return {
            ...category,
            createdAt: new Date(category.createdAt)
        };
    }

    async create(category: Category): Promise<Category> {
        const storedCategory: Category = {
            ...category,
            createdAt: new Date(category.createdAt)
        };

        this.categories.push(storedCategory);

        return {
            ...storedCategory,
            createdAt: new Date(storedCategory.createdAt)
        };
    }
}