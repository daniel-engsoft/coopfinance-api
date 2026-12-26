import { Router } from "express";

import { CategoryController } from "../controllers/category.controller.js";

import { createCategorySchema } from "../schemas/category.schema.js";
import { validateBody } from "../middlewares/validate.middleware.js";

export const createCategoryRouter = (
    categoryController: CategoryController
) => {
    const router = Router();

    router.get("/", categoryController.findAll);

    router.post(
        "/",
        validateBody(createCategorySchema),
        categoryController.create
    );

    return router;
};