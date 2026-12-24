import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSchema, printSchema } from "graphql";
import { graphqlModules } from "../modules/index.ts";
import { composeSchema } from "../utils/graphql.ts";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outPath = path.resolve(__dirname, "./schema.graphql");

const baseRoot = `
type Query {
  _empty: Boolean
}

type Mutation {
  _empty: Boolean
}
`;

const combined = composeSchema(baseRoot, graphqlModules);
const printed = printSchema(buildSchema(combined));

// Remove internal _empty placeholders from the printed merged SDL
const cleaned = printed
  .replace(/^\s*_empty: Boolean\n/gm, "")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

const header = `# Generated from backend/src/modules/**/*.schema.graphql\n# Run \`pnpm schema:sync\` in backend/ after editing a module schema.\n\n`;
fs.writeFileSync(outPath, `${header}${cleaned}\n`, "utf8");
console.log(`Wrote merged schema to ${outPath}`);
