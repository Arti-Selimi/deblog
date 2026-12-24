import type { GraphqlModule } from "../utils/graphql.ts";
import { authGraphqlModule } from "./auth/auth.module.ts";
import { blogGraphqlModule } from "./blog/blog.module.ts";
import { healthGraphqlModule } from "./health/health.module.ts";
import { marginGraphqlModule } from "./margin/margin.module.ts";
import { profileGraphqlModule } from "./profile/profile.module.ts";
import { reviewGraphqlModule } from "./review/review.module.ts";

export const graphqlModules: GraphqlModule[] = [
  healthGraphqlModule,
  authGraphqlModule,
  profileGraphqlModule,
  blogGraphqlModule,
  marginGraphqlModule,
  reviewGraphqlModule,
];
