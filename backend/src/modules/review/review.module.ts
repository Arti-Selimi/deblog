import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import type { GraphqlModule } from "../../utils/graphql.ts";
import { reviewResolvers } from "./review.resolvers.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const typeDefs = fs.readFileSync(path.resolve(__dirname, "./review.schema.graphql"), "utf8");

export const reviewGraphqlModule: GraphqlModule = {
  name: "review",
  typeDefs,
  resolvers: reviewResolvers,
};
