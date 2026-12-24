import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "../backend/src/graphql/schema.graphql",
  documents: ["src/graphql/**/*.graphql"],
  generates: {
    "./src/gql/schema.ts": {
      plugins: ["typescript"],
      config: {
        useTypeImports: true,
        scalars: {
          ID: "string",
        },
      },
    },
    "./src/gql/operations.ts": {
      plugins: [
        "typescript-operations",
        "typescript-react-apollo",
      ],
      config: {
        useTypeImports: true,
        withHooks: true,
        withHOC: false,
        withComponent: false,
        apolloReactCommonImportFrom: "@apollo/client/react",
        apolloReactHooksImportFrom: "@apollo/client/react",
        importSchemaTypesFrom: "./schema",
      },
    },
  },
};

export default config;
