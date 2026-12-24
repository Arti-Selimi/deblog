import type { FastifyReply, FastifyRequest } from "fastify";
import { getHealthStatus } from "./health.service.ts";

export async function healthController(_request: FastifyRequest, reply: FastifyReply) {
  return reply.send(getHealthStatus());
}
