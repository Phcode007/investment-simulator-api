import Fastify from "fastify";
import cors from "@fastify/cors";
import { dindinRoutes } from "./modules/dindin/dindin.routes.js";

export async function buildApp() {
    const app = Fastify({ logger: true });

    await app.register(cors, { origin: true });

    app.get("/teste", async () => ({
        status: true,
        message: "O Troço funciona!!!"
    }))

    await app.register(dindinRoutes)

    return app;
}