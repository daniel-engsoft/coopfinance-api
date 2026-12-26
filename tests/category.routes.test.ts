
import { beforeEach, describe, expect, it } from "vitest";
import request from "supertest";

import { createApp } from "../src/app.js";

describe("Category Routes", () => {
    let app: ReturnType<typeof createApp>;

    beforeEach(() => {
        app = createApp();
    });

    it("should create a category", async () => {
        const response = await request(app)
            .post("/api/categories")
            .send({
                name: "Transporte",
                type: "EXPENSE"
            });

        expect(response.status).toBe(201);

        expect(response.body.status).toBe("success");
        expect(response.body.data.id).toBeTruthy();
        expect(response.body.data.name).toBe("Transporte");
        expect(response.body.data.type).toBe("EXPENSE");
        expect(response.body.data.createdAt).toBeTruthy();
    });

    it("should list registered categories", async () => {
        await request(app)
            .post("/api/categories")
            .send({
                name: "Transporte",
                type: "EXPENSE"
            });

        const response = await request(app)
            .get("/api/categories");

        expect(response.status).toBe(200);
        expect(response.body.status).toBe("success");

        expect(response.body.data).toEqual(
            expect.arrayContaining([
                expect.objectContaining({
                    name: "Transporte",
                    type: "EXPENSE"
                })
            ])
        );
    });

    it("should reject invalid category data", async () => {
        const response = await request(app)
            .post("/api/categories")
            .send({
                name: "Al",
                type: "EXPENSE"
            });

        expect(response.status).toBe(400);

        expect(response.body.status).toBe("error");
        expect(response.body.message).toBe("Validation failed");
    });

    it("should reject duplicate categories", async () => {
        await request(app)
            .post("/api/categories")
            .send({
                name: "Alimentação",
                type: "EXPENSE"
            });

        const response = await request(app)
            .post("/api/categories")
            .send({
                name: "alimentação",
                type: "EXPENSE"
            });

        expect(response.status).toBe(409);

        expect(response.body).toEqual({
            status: "error",
            message: "Category already exists"
        });
    });
});
