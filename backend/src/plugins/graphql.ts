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

const baseRootSchema = `
type Query {
  _empty: Boolean
}

type Mutation {
  _empty: Boolean
}
`;

export default asGlobalPlugin<GraphqlPluginOptions>(async (app, opts) => {
  const schema = composeSchema(baseRootSchema, opts.modules);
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
