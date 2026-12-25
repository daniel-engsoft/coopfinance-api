import express from "express";
import { z } from "zod";

import { validateBody } from "../src/middlewares/validate.middleware.js";

import { describe, expect, it, vi } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import { errorHandler } from "../src/middlewares/error.middleware.js";

const validationTestApp = express();

const testSchema = z.object({
    name: z.string()
        .trim()
        .min(3, "Name must contain at least 3 characters")
});

validationTestApp.use(express.json());

validationTestApp.post(
    "/test-validation",
    validateBody(testSchema),
    (request, response) =>{
        response.status(201).json({
            name: request.body.name
        });
    }
);

validationTestApp.use(errorHandler);

describe("GET /api/health", () => {
    it("should return HTTP 200 with the expected response", async () => {
        const response = await request(app)
            .get("/api/health");

        expect(response.status).toBe(200);

        expect(response.headers["content-type"])
            .toContain("application/json");

        expect(response.body).toEqual({
            status: "success",
            message: "CoopFinance API is running!"

        });
    });
});

describe("Not Found Middleware", () => {
    it("should return HTTP 404 for an unknown route", async () => {
        const response = await request(app)
            .get("/api/unknown");

        expect(response.status).toBe(404);

        expect(response.body).toEqual({
            status: "error",
            message: "Route not found",
            path: "/api/unknown"
        });
    });
});

describe("Error Middleware", () => {
    it("should return HTTP 500 without exposing internal error details", async () => {
        const testApp = express();

        const consoleErrorSpy = vi
            .spyOn(console, "error")
            .mockImplementation(() => undefined);

        testApp.get("/test-error", (_request, _response, next) => {
            next(new Error("Sensitive internal details"));
        });

        testApp.use(errorHandler);

        try{
            const response = await request(testApp)
                .get("/test-error");

            expect(response.status).toBe(500);

            expect(response.headers["content-type"])
                .toContain("application/json");

            expect(response.body).toEqual({
                status: "error",
                message: "Internal server error"
            });

            expect(JSON.stringify(response.body))
                .not.toContain("Sensitive Internal details");

            expect(consoleErrorSpy).toHaveBeenCalledOnce();
        } finally {
            consoleErrorSpy.mockRestore();
        }
    });
});

describe("Body Validation Middleware", () => {
    it("should accept valid data and normalize the input", async () => {
        const response = await request(validationTestApp)
            .post("/test-validation")
            .send({
                name: " Daniel "
            });

        expect(response.status).toBe(201);

        expect(response.body).toEqual({
            name: "Daniel"
        });
    });

    it("should return HTTP 400 for invalid data", async () => {
        const response = await request(validationTestApp)
            .post("/test-validation")
            .send({
                name:"A1"
            });

        expect(response.status).toBe(400);

        expect(response.body).toEqual({
            status: "error",
            message: 'Validation failed',
            issues: [
                {
                    path: ["name"],
                    message: "Name must contain at least 3 characters"
                }
            ]
        });
    });
});