import Fastify from "fastify";
import healthModule from "./modules/health/health.module.ts";
import { graphqlModules } from "./modules/index.ts";
import authPlugin from "./plugins/auth.ts";
import cookiePlugin from "./plugins/cookie.ts";
import corsPlugin from "./plugins/cors.ts";
import graphqlPlugin from "./plugins/graphql.ts";
import prismaPlugin from "./plugins/prisma.ts";

export async function buildApp() {
  const app = Fastify({ logger: true });

  // Plugins
  await app.register(corsPlugin);
  await app.register(cookiePlugin);
  await app.register(prismaPlugin);
  await app.register(authPlugin);
  await app.register(graphqlPlugin, { modules: graphqlModules });

  // Root info
  app.get("/", async () => ({
    service: "deblog-api",
    status: "ok",
    graphql: "/graphql",
  }));

  // HTTP modules
  await app.register(healthModule);

  return app;
}
