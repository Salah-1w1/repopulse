import Fastify from "fastify";
import { PrismaClient } from "@prisma/client";
const app = Fastify({ logger: true });
const prisma = new PrismaClient();
app.get("/api/v1/health", async (_request, reply) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { status: "ok", database: "ready" };
  } catch {
    return reply.code(503).send({
      error: {
        code: "DATABASE_UNAVAILABLE",
        message: "Database readiness check failed",
      },
    });
  }
});
await app.listen({ host: "0.0.0.0", port: Number(process.env.PORT ?? 3000) });
