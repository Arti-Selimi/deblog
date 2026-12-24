import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { GraphqlModule } from "../../utils/graphql.ts";
import { profileResolvers } from "./profile.resolvers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const typeDefs = fs.readFileSync(path.resolve(__dirname, "./profile.schema.graphql"), "utf8");

export const profileGraphqlModule: GraphqlModule = {
  name: "profile",
  typeDefs,
  resolvers: profileResolvers,
};
