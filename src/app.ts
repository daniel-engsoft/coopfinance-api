import express from "express";

import healthRouter from "./routes/health.routes.js";
import { notFoundHandler } from "./middlewares/not-found.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

//Remove a identificação padrão do Express.
app.disable("x-powered-by");

// Permite interpretar requisições Json.
app.use(express.json());

//Registra rotas da API
app.use("/api", healthRouter);

//Trata rotas inexistentes
app.use(notFoundHandler);

//Trata erros da aplicação
app.use(errorHandler);

// app.get("/api/health", (_request, response) => {
//     response.status(200).json({
//         status: "success",
//         message: "CoopFinance API is running!"
//     });
// });

export default app;