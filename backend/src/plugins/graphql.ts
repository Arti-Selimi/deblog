import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mercurius from "mercurius";
import type { PrismaClient } from "../generated/client.ts";
import { composeSchema, type GraphqlModule, mergeResolvers } from "../utils/graphql.ts";
import { asGlobalPlugin } from "../utils/plugin.ts";

declare module "mercurius" {
  interface MercuriusContext {
    prisma: PrismaClient;
    userId: string | null;
  }
}

export interface GraphqlPluginOptions {
  modules: GraphqlModule[];
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const baseSchemaPath = path.resolve(__dirname, "../graphql/schema.graphql");

export default asGlobalPlugin<GraphqlPluginOptions>(async (app, opts) => {
  const baseSchema = fs.readFileSync(baseSchemaPath, "utf8");
  const schema = composeSchema(baseSchema, opts.modules);
  const resolvers = mergeResolvers(opts.modules.map((m) => m.resolvers));

  await app.register(mercurius, {
    schema,
    resolvers,
    graphiql: process.env.NODE_ENV !== "production",
    context: async (request) => ({
      prisma: app.prisma,
      userId: request.userId,
    }),
  });
});
