import type { ErrorRequestHandler } from "express";
import { ZodError } from "zod";
import { AppError } from "../errors/app-error.js";

export const errorHandler : ErrorRequestHandler = (
    error,
    _request,
    response,
    _next
) => {
    if (error instanceof ZodError) {
        response.status(400).json({
            status: "error",
            message: "Validation failed",
            issues: error.issues.map((issue) => ({
                path: issue.path,
                message: issue.message
            }))
        });

        return;
    }

    if (error instanceof AppError){
        response.status(error.statusCode).json({
            status: "error",
            message: error.message
        });

        return;
    }

    console.error(error);

    response.status(500).json({
        status: "error",
        message: "Internal server error"
    });
};