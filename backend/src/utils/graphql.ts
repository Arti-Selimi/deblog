import type { IResolvers, MercuriusContext } from "mercurius";
import { unauthenticated } from "./errors.ts";

export interface GraphqlModule {
  name: string;
  typeDefs: string;
  resolvers: IResolvers;
}

export function requireUser(ctx: MercuriusContext): string {
  if (!ctx.userId) {
    throw unauthenticated();
  }
  return ctx.userId;
}

export function toIso(value: Date | string): string {
  return value instanceof Date ? value.toISOString() : String(value);
}

export function mergeResolvers(modules: IResolvers[]): IResolvers {
  const merged: Record<string, Record<string, unknown>> = {};

  for (const mod of modules) {
    for (const [typeName, fields] of Object.entries(mod)) {
      if (!fields || typeof fields !== "object") continue;
      merged[typeName] = {
        ...merged[typeName],
        ...(fields as Record<string, unknown>),
      };
    }
  }

  return merged as IResolvers;
}

export function composeSchema(baseSchema: string, modules: GraphqlModule[]): string {
  return [baseSchema.trim(), ...modules.map((m) => m.typeDefs.trim())]
    .filter(Boolean)
    .join("\n\n");
}
