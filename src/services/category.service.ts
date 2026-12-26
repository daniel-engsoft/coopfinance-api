import { randomUUID } from "node:crypto";

import type { Category } from "../domain/category.js";
import type { CreateCategoryInput } from "../schemas/category.schema.js";
import type { CategoryRepository } from "../repositories/category.repository.js";

import { AppError } from "../errors/app-error.js";

export class CategoryService{
    constructor(
        private readonly categoryRepository: CategoryRepository
    ) {}

    async create(input: CreateCategoryInput): Promise<Category> {
        const name = input.name.trim();

        const existingCategory = 
            await this.categoryRepository.findByNameAndType(
                name,
                input.type
            );

        if (existingCategory) {
            throw new AppError(409, "Category already exists");
        }

        const category: Category = {
            id: randomUUID(),
            name,
            type: input.type,
            createdAt: new Date()
        };

        return this.categoryRepository.create(category);
    }

    async findAll(): Promise<Category[]> {
        return this.categoryRepository.findAll();
    }
}