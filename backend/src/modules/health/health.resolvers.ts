import type { IResolvers } from "mercurius";
import { checkDatabaseHealth } from "./health.service.ts";

export const healthResolvers: IResolvers = {
  Query: {
    health: async (_root, _args, ctx) => checkDatabaseHealth(ctx.prisma),
  },
};
