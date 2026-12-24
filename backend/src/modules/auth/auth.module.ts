import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { GraphqlModule } from "../../utils/graphql.ts";
import { authResolvers } from "./auth.resolvers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const typeDefs = fs.readFileSync(path.resolve(__dirname, "./auth.schema.graphql"), "utf8");

export const authGraphqlModule: GraphqlModule = {
  name: "auth",
  typeDefs,
  resolvers: authResolvers,
};
