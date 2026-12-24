import type { FastifyInstance } from "fastify";
import { healthController } from "./health.controller.ts";
import { healthSchema } from "./health.schema.ts";

export default async function healthRoutes(app: FastifyInstance) {
  app.route({
    method: "GET",
    url: "/health",
    schema: healthSchema,
    handler: healthController,
  });
}
