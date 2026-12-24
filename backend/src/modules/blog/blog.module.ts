import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { GraphqlModule } from "../../utils/graphql.ts";
import { blogResolvers } from "./blog.resolvers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const typeDefs = fs.readFileSync(path.resolve(__dirname, "./blog.schema.graphql"), "utf8");

export const blogGraphqlModule: GraphqlModule = {
  name: "blog",
  typeDefs,
  resolvers: blogResolvers,
};
