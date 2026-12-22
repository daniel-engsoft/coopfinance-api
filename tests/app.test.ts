import express from "express";

import { describe, expect, it, vi } from "vitest";
import request from "supertest";

import app from "../src/app.js";
import { errorHandler } from "../src/middlewares/error.midleware.js";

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