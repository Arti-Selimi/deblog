import type { CodegenConfig } from "@graphql-codegen/cli";

const config: CodegenConfig = {
  schema: "../backend/src/graphql/schema.graphql",
  documents: ["src/graphql/**/*.graphql"],
  generates: {
    "./src/gql/graphql.ts": {
      plugins: [
        "typescript",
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
        scalars: {
          ID: "string",
        },
      },
    },
  },
};

export default config;
