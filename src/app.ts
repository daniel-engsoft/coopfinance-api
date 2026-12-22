import express from "express";

const app = express();

app.disable("x-powered-by");

app.use(express.json());

app.get("/api/health", (_request, response) => {
    response.status(200).json({
        status: "success",
        message: "CoopFinance API is running!"
    });
});

export default app;