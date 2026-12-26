import express from "express";

import healthRouter from "./routes/health.routes.js";
import { createCategoryRouter } from "./routes/category.routes.js";

import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

import { InMemoryCategoryRepository } from "./repositories/in-memory-category.repository.js";
import type { CategoryRepository } from "./repositories/category.repository.js";

import { CategoryService } from "./services/category.service.js";
import { CategoryController } from "./controllers/category.controller.js";

export const createApp = (
    categoryRepository: CategoryRepository =
        new InMemoryCategoryRepository()
) => {
    const app = express();

    //Remove a identificação padrão do Express.
    app.disable("x-powered-by");

    // Permite interpretar requisições Json.
    app.use(express.json());

    // Instancia as dependencias do módulo de categorias.

    const categoryService = new CategoryService(
        categoryRepository
    );

    const categoryController = new CategoryController(
        categoryService
    );

    //Registra rotas da API
    app.use("/api", healthRouter);

    app.use(
        "/api/categories",
        createCategoryRouter(categoryController)
    );

    //Trata rotas inexistentes
    app.use(notFoundHandler);

    //Trata erros da aplicação
    app.use(errorHandler);

    return app;

    // app.get("/api/health", (_request, response) => {
    //     response.status(200).json({
    //         status: "success",
    //         message: "CoopFinance API is running!"
    //     });
    // });
};

const app = createApp();

export default app;