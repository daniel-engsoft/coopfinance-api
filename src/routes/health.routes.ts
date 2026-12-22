import { Router } from "express";

const healthRouter = Router();

healthRouter.get("/health", (_request, response) => {
    response.status(200).json({
       status: "success",
       message: "CoopFinance API is running!" 
    });
});

export default healthRouter;