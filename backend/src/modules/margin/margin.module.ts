import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { GraphqlModule } from "../../utils/graphql.ts";
import { marginResolvers } from "./margin.resolvers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const typeDefs = fs.readFileSync(path.resolve(__dirname, "./margin.schema.graphql"), "utf8");

export const marginGraphqlModule: GraphqlModule = {
  name: "margin",
  typeDefs,
  resolvers: marginResolvers,
};
