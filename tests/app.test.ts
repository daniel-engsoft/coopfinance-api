import { describe, expect, it } from "vitest";
import request from "supertest";

import app from "../src/app.js";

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

        })
    })
})