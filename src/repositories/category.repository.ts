import type { Category, CategoryType } from "../domain/category.js";

export interface CategoryRepository {
    findAll(): Promise<Category[]>;

    findByNameAndType(
        name: string,
        type: CategoryType
    ): Promise<Category | null>;

    create(category: Category): Promise<Category>;
}