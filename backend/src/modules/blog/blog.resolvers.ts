import type { IResolvers } from "mercurius";
import { requireUser, toIso } from "../../utils/graphql.ts";
import { estimateReadingTimeMinutes } from "../../utils/slug.ts";
import {
  type CreateBlogInput,
  createBlog,
  deleteBlog,
  getBlogByIdOrSlug,
  getFeaturedBlog,
  type ListBlogsFilter,
  listBlogs,
  type UpdateBlogInput,
  updateBlog,
} from "./blog.service.ts";

export const blogResolvers: IResolvers = {
  Query: {
    blogs: async (_root, args: ListBlogsFilter, ctx) =>
      listBlogs(ctx.prisma, args, ctx.userId),
    blog: async (_root, args: { idOrSlug: string }, ctx) =>
      getBlogByIdOrSlug(ctx.prisma, args.idOrSlug, ctx.userId),
    featuredBlog: async (_root, _args, ctx) => getFeaturedBlog(ctx.prisma),
  },

  Mutation: {
    createBlog: async (_root, args: { input: CreateBlogInput }, ctx) =>
      createBlog(ctx.prisma, requireUser(ctx), args.input),
    updateBlog: async (_root, args: { id: string; input: UpdateBlogInput }, ctx) =>
      updateBlog(ctx.prisma, requireUser(ctx), args.id, args.input),
    deleteBlog: async (_root, args: { id: string }, ctx) =>
      deleteBlog(ctx.prisma, requireUser(ctx), args.id),
  },

  Blog: {
    createdAt: (parent: { createdAt: Date }) => toIso(parent.createdAt),
    updatedAt: (parent: { updatedAt: Date }) => toIso(parent.updatedAt),
    author: async (parent: { userId: string; user?: { profile?: unknown } }, _args, ctx) => {
      if (parent.user && parent.user.profile !== undefined) return parent.user.profile;
      return ctx.prisma.profile.findUnique({ where: { userId: parent.userId } });
    },
    user: (parent: { userId: string; user?: unknown }, _args, ctx) =>
      parent.user ?? ctx.prisma.user.findUnique({ where: { id: parent.userId } }),
    body: (parent: { id: string; body?: unknown }, _args, ctx) =>
      parent.body !== undefined
        ? parent.body
        : ctx.prisma.blogBody.findUnique({ where: { blogId: parent.id } }),
    readingTimeMinutes: async (
      parent: { id: string; body?: { content: string } | null },
      _args,
      ctx,
    ) => {
      const content =
        parent.body?.content ??
        (await ctx.prisma.blogBody.findUnique({ where: { blogId: parent.id } }))?.content ??
        "";
      return estimateReadingTimeMinutes(content);
    },
    margins: (parent: { id: string; margins?: unknown[] }, _args, ctx) =>
      parent.margins ??
      ctx.prisma.margin.findMany({
        where: { blogId: parent.id },
        orderBy: { createdAt: "desc" },
      }),
    reviews: (parent: { id: string; reviews?: unknown[] }, _args, ctx) =>
      parent.reviews ??
      ctx.prisma.review.findMany({
        where: { blogId: parent.id },
        orderBy: { createdAt: "desc" },
      }),
    marginCount: async (parent: { id: string; margins?: unknown[] }, _args, ctx) => {
      if (Array.isArray(parent.margins)) return parent.margins.length;
      return ctx.prisma.margin.count({ where: { blogId: parent.id } });
    },
    reviewCount: async (parent: { id: string; reviews?: unknown[] }, _args, ctx) => {
      if (Array.isArray(parent.reviews)) return parent.reviews.length;
      return ctx.prisma.review.count({ where: { blogId: parent.id } });
    },
    averageRating: async (
      parent: { id: string; reviews?: Array<{ rating: number | null }> },
      _args,
      ctx,
    ) => {
      const reviews =
        parent.reviews ??
        (await ctx.prisma.review.findMany({
          where: { blogId: parent.id },
          select: { rating: true },
        }));
      const rated = reviews
        .map((r) => r.rating)
        .filter((r): r is number => typeof r === "number");
      if (rated.length === 0) return null;
      const sum = rated.reduce((acc, r) => acc + r, 0);
      return Number((sum / rated.length).toFixed(1));
    },
  },

  BlogBody: {
    citations: (parent: { id: string; citations?: unknown[] }, _args, ctx) =>
      parent.citations ??
      ctx.prisma.citation.findMany({
        where: { blogBodyId: parent.id },
        orderBy: [{ paragraphIndex: "asc" }, { startOffset: "asc" }, { createdAt: "asc" }],
      }),
    margins: (parent: { id: string; margins?: unknown[] }, _args, ctx) =>
      parent.margins ??
      ctx.prisma.margin.findMany({
        where: { blogBodyId: parent.id },
        orderBy: { createdAt: "desc" },
      }),
  },
};
