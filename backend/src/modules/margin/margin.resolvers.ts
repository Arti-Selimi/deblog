import type { IResolvers } from "mercurius";
import { requireUser, toIso } from "../../utils/graphql.ts";
import {
  type CreateMarginInput,
  createMargin,
  deleteMargin,
  listBlogMargins,
  listUserMargins,
  type UpdateMarginInput,
  updateMargin,
} from "./margin.service.ts";

export const marginResolvers: IResolvers = {
  Query: {
    margins: async (
      _root,
      args: { blogId: string; filter?: "ALL" | "MINE" | null },
      ctx,
    ) => listBlogMargins(ctx.prisma, args.blogId, args.filter, ctx.userId),
    myMargins: async (_root, _args, ctx) =>
      listUserMargins(ctx.prisma, requireUser(ctx)),
  },

  Mutation: {
    createMargin: async (_root, args: { input: CreateMarginInput }, ctx) =>
      createMargin(ctx.prisma, requireUser(ctx), args.input),
    updateMargin: async (_root, args: { id: string; input: UpdateMarginInput }, ctx) =>
      updateMargin(ctx.prisma, requireUser(ctx), args.id, args.input),
    deleteMargin: async (_root, args: { id: string }, ctx) =>
      deleteMargin(ctx.prisma, requireUser(ctx), args.id),
  },

  Citation: {
    createdAt: (parent: { createdAt: Date }) => toIso(parent.createdAt),
    margins: (parent: { id: string; margins?: unknown[] }, _args, ctx) =>
      parent.margins ??
      ctx.prisma.margin.findMany({
        where: { citationId: parent.id },
        orderBy: { createdAt: "desc" },
      }),
  },

  Margin: {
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
    citation: (parent: { citationId: string | null; citation?: unknown }, _args, ctx) => {
      if (!parent.citationId) return null;
      return parent.citation !== undefined
        ? parent.citation
        : ctx.prisma.citation.findUnique({ where: { id: parent.citationId } });
    },
  },
};
