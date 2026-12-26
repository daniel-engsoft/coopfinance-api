
import type { RequestHandler } from "express";

import type { CreateCategoryInput } from "../schemas/category.schema.js";
import type { CategoryService } from "../services/category.service.js";

export class CategoryController {
    constructor(
        private readonly categoryService: CategoryService
    ) {}

    create: RequestHandler = async (request, response) => {
        const input = request.body as CreateCategoryInput;

        const category = await this.categoryService.create(input);

        response.status(201).json({
            status: "success",
            data: category
        });
    };

    findAll: RequestHandler = async (_request, response) => {
        const categories = await this.categoryService.findAll();

        response.status(200).json({
            status: "success",
            data: categories
        });
    };
}
