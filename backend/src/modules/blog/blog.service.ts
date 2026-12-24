import type { PrismaClient } from "../../generated/client.ts";
import { badInput, forbidden, notFound } from "../../utils/errors.ts";
import { createUniqueSlug } from "../../utils/slug.ts";

export interface ListBlogsFilter {
  category?: string | null;
  tag?: string | null;
  search?: string | null;
  authorId?: string | null;
  includeDrafts?: boolean | null;
}

export interface CreateBlogInput {
  title: string;
  subtitle?: string | null;
  category?: string | null;
  tags?: string[] | null;
  content: string;
  published?: boolean | null;
}

export interface UpdateBlogInput {
  title?: string | null;
  subtitle?: string | null;
  category?: string | null;
  tags?: string[] | null;
  content?: string | null;
  published?: boolean | null;
}

function normalizeTags(tags?: string[] | null): string[] {
  if (!tags) return [];
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of tags) {
    const cleaned = raw.trim();
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
  }
  return result.slice(0, 8);
}

const blogDetailInclude = {
  body: {
    include: {
      citations: {
        orderBy: [
          { paragraphIndex: "asc" as const },
          { startOffset: "asc" as const },
          { createdAt: "asc" as const },
        ],
      },
    },
  },
  user: { include: { profile: true } },
  reviews: {
    orderBy: { createdAt: "desc" as const },
    include: { user: { include: { profile: true } } },
  },
  margins: {
    orderBy: { createdAt: "desc" as const },
    include: {
      user: { include: { profile: true } },
      citation: true,
    },
  },
};

export async function listBlogs(
  prisma: PrismaClient,
  filter: ListBlogsFilter,
  userId: string | null,
) {
  const where: Record<string, unknown> = {};

  if (filter.category && filter.category.toLowerCase() !== "all") {
    where.category = { equals: filter.category, mode: "insensitive" };
  }

  if (filter.tag && filter.tag.trim()) {
    where.tags = { has: filter.tag.trim() };
  }

  if (filter.authorId) {
    where.userId = filter.authorId;
  }

  if (filter.includeDrafts && userId) {
    if (!filter.authorId || filter.authorId !== userId) {
      where.OR = [{ published: true }, { userId }];
    }
  } else {
    where.published = true;
  }

  if (filter.search && filter.search.trim()) {
    const q = filter.search.trim();
    const searchClause = [
      { title: { contains: q, mode: "insensitive" } },
      { subtitle: { contains: q, mode: "insensitive" } },
      { category: { contains: q, mode: "insensitive" } },
      { user: { profile: { displayName: { contains: q, mode: "insensitive" } } } },
      { body: { content: { contains: q, mode: "insensitive" } } },
    ];

    if (where.OR) {
      where.AND = [{ OR: where.OR }, { OR: searchClause }];
      delete where.OR;
    } else {
      where.OR = searchClause;
    }
  }

  return prisma.blog.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      body: true,
      user: { include: { profile: true } },
      reviews: true,
      margins: true,
    },
  });
}

export async function getBlogByIdOrSlug(
  prisma: PrismaClient,
  idOrSlug: string,
  userId: string | null,
) {
  const blog = await prisma.blog.findFirst({
    where: {
      OR: [{ id: idOrSlug }, { slug: idOrSlug }],
    },
    include: blogDetailInclude,
  });

  if (!blog) return null;
  if (!blog.published && blog.userId !== userId) return null;
  return blog;
}

export async function getFeaturedBlog(prisma: PrismaClient) {
  return prisma.blog.findFirst({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    include: blogDetailInclude,
  });
}

export async function createBlog(
  prisma: PrismaClient,
  userId: string,
  input: CreateBlogInput,
) {
  const title = input.title.trim();
  const content = input.content.trim();

  if (!title) throw badInput("Title is required.");
  if (!content) throw badInput("Blog content is required.");

  return prisma.blog.create({
    data: {
      userId,
      title,
      slug: createUniqueSlug(title),
      subtitle: input.subtitle?.trim() || null,
      category: input.category?.trim() || "Essay",
      tags: normalizeTags(input.tags),
      published: input.published ?? true,
      body: { create: { content } },
    },
    include: blogDetailInclude,
  });
}

export async function updateBlog(
  prisma: PrismaClient,
  userId: string,
  id: string,
  input: UpdateBlogInput,
) {
  const existing = await prisma.blog.findUnique({
    where: { id },
    include: { body: true },
  });

  if (!existing) throw notFound("Blog not found.");
  if (existing.userId !== userId) throw forbidden("You can only edit your own blogs.");

  const data: Record<string, unknown> = {};
  if (typeof input.title === "string") {
    const title = input.title.trim();
    if (!title) throw badInput("Title cannot be empty.");
    data.title = title;
  }
  if (input.subtitle !== undefined) {
    data.subtitle = input.subtitle?.trim() || null;
  }
  if (typeof input.category === "string") {
    data.category = input.category.trim() || "Essay";
  }
  if (input.tags !== undefined) {
    data.tags = normalizeTags(input.tags);
  }
  if (typeof input.published === "boolean") {
    data.published = input.published;
  }

  const contentUpdate =
    typeof input.content === "string" ? input.content.trim() : undefined;
  if (contentUpdate !== undefined && !contentUpdate) {
    throw badInput("Blog content cannot be empty.");
  }

  return prisma.blog.update({
    where: { id },
    data: {
      ...data,
      ...(contentUpdate !== undefined
        ? {
            body: existing.body
              ? { update: { content: contentUpdate } }
              : { create: { content: contentUpdate } },
          }
        : {}),
    },
    include: blogDetailInclude,
  });
}

export async function deleteBlog(prisma: PrismaClient, userId: string, id: string) {
  const existing = await prisma.blog.findUnique({ where: { id } });
  if (!existing) throw notFound("Blog not found.");
  if (existing.userId !== userId) throw forbidden("You can only delete your own blogs.");

  await prisma.blog.delete({ where: { id } });
  return true;
}
