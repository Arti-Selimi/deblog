import type { IResolvers } from "mercurius";
import { requireUser, toIso } from "../../utils/graphql.ts";
import {
  type CreateReviewInput,
  createReview,
  deleteReview,
  listBlogReviews,
  type UpdateReviewInput,
  updateReview,
} from "./review.service.ts";

export const reviewResolvers: IResolvers = {
  Query: {
    reviews: async (_root, args: { blogId: string }, ctx) =>
      listBlogReviews(ctx.prisma, args.blogId),
  },

  Mutation: {
    createReview: async (_root, args: { input: CreateReviewInput }, ctx) =>
      createReview(ctx.prisma, requireUser(ctx), args.input),
    updateReview: async (_root, args: { id: string; input: UpdateReviewInput }, ctx) =>
      updateReview(ctx.prisma, requireUser(ctx), args.id, args.input),
    deleteReview: async (_root, args: { id: string }, ctx) =>
      deleteReview(ctx.prisma, requireUser(ctx), args.id),
  },

  Review: {
    createdAt: (parent: { createdAt: Date }) => toIso(parent.createdAt),
    updatedAt: (parent: { updatedAt: Date }) => toIso(parent.updatedAt),
    author: async (parent: { userId: string; user?: { profile?: unknown } }, _args, ctx) => {
      if (parent.user && parent.user.profile !== undefined) return parent.user.profile;
      return ctx.prisma.profile.findUnique({ where: { userId: parent.userId } });
    },
    user: (parent: { userId: string; user?: unknown }, _args, ctx) =>
      parent.user ?? ctx.prisma.user.findUnique({ where: { id: parent.userId } }),
    blog: (parent: { blogId: string; blog?: unknown }, _args, ctx) =>
      parent.blog ?? ctx.prisma.blog.findUnique({ where: { id: parent.blogId } }),
  },
};
