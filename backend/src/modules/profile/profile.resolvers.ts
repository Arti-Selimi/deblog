import type { IResolvers } from "mercurius";
import { requireUser, toIso } from "../../utils/graphql.ts";
import {
  getProfileByUsername,
  listProfiles,
  type UpdateProfileInput,
  updateUserProfile,
} from "./profile.service.ts";

export const profileResolvers: IResolvers = {
  Query: {
    profile: async (_root, args: { username: string }, ctx) =>
      getProfileByUsername(ctx.prisma, args.username),
    profiles: async (_root, _args, ctx) => listProfiles(ctx.prisma),
  },

  Mutation: {
    updateProfile: async (_root, args: { input: UpdateProfileInput }, ctx) => {
      const userId = requireUser(ctx);
      return updateUserProfile(ctx.prisma, userId, args.input);
    },
  },

  Profile: {
    createdAt: (parent: { createdAt: Date }) => toIso(parent.createdAt),
    updatedAt: (parent: { updatedAt: Date }) => toIso(parent.updatedAt),
    user: (parent: { userId: string; user?: unknown }, _args, ctx) =>
      parent.user ?? ctx.prisma.user.findUnique({ where: { id: parent.userId } }),
  },
};
