import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { FastifyInstance } from "fastify";
import type { GraphqlModule } from "../../utils/graphql.ts";
import { healthResolvers } from "./health.resolvers.ts";
import healthRoutes from "./health.routes.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const typeDefs = fs.readFileSync(path.resolve(__dirname, "./health.schema.graphql"), "utf8");

export const healthGraphqlModule: GraphqlModule = {
  name: "health",
  typeDefs,
  resolvers: healthResolvers,
};

export default async function healthModule(app: FastifyInstance) {
  await app.register(healthRoutes);
}
