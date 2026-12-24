import type { IResolvers } from "mercurius";
import { clearSessionCookie, setSessionCookie } from "../../utils/auth.ts";
import { toIso } from "../../utils/graphql.ts";
import {
  getCurrentUser,
  type LoginInput,
  loginUser,
  type RegisterInput,
  registerUser,
} from "./auth.service.ts";

export const authResolvers: IResolvers = {
  Query: {
    me: async (_root, _args, ctx) => getCurrentUser(ctx.prisma, ctx.userId),
  },

  Mutation: {
    register: async (_root, args: { input: RegisterInput }, ctx) => {
      const payload = await registerUser(ctx.prisma, args.input);
      setSessionCookie(ctx.reply, payload.token);
      return payload;
    },

    login: async (_root, args: { input: LoginInput }, ctx) => {
      const payload = await loginUser(ctx.prisma, args.input);
      setSessionCookie(ctx.reply, payload.token);
      return payload;
    },

    logout: async (_root, _args, ctx) => {
      clearSessionCookie(ctx.reply);
      return true;
    },
  },

  User: {
    email: (parent: { id: string; email: string }, _args, ctx) =>
      ctx.userId === parent.id ? parent.email : null,
    createdAt: (parent: { createdAt: Date }) => toIso(parent.createdAt),
    profile: (parent: { id: string; profile?: unknown }, _args, ctx) =>
      parent.profile !== undefined
        ? parent.profile
        : ctx.prisma.profile.findUnique({ where: { userId: parent.id } }),
    blogs: (parent: { id: string }, _args, ctx) =>
      ctx.prisma.blog.findMany({
        where:
          ctx.userId === parent.id
            ? { userId: parent.id }
            : { userId: parent.id, published: true },
        orderBy: { createdAt: "desc" },
      }),
    margins: (parent: { id: string }, _args, ctx) =>
      ctx.prisma.margin.findMany({
        where: { userId: parent.id },
        orderBy: { createdAt: "desc" },
      }),
    reviews: (parent: { id: string }, _args, ctx) =>
      ctx.prisma.review.findMany({
        where: { userId: parent.id },
        orderBy: { createdAt: "desc" },
      }),
  },
};
