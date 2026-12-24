import type { PrismaClient } from "../../generated/client.ts";
import { badInput, forbidden, notFound } from "../../utils/errors.ts";

export interface CitationInput {
  text: string;
  startOffset?: number | null;
  endOffset?: number | null;
  paragraphIndex?: number | null;
}

export interface CreateMarginInput {
  blogId: string;
  title?: string | null;
  content: string;
  citationId?: string | null;
  citation?: CitationInput | null;
}

export interface UpdateMarginInput {
  title?: string | null;
  content: string;
}

export async function listBlogMargins(
  prisma: PrismaClient,
  blogId: string,
  filter: "ALL" | "MINE" | null | undefined,
  userId: string | null,
) {
  if (filter === "MINE") {
    if (!userId) return [];
    return prisma.margin.findMany({
      where: { blogId, userId },
      orderBy: { createdAt: "desc" },
      include: {
        user: { include: { profile: true } },
        citation: true,
      },
    });
  }

  return prisma.margin.findMany({
    where: { blogId },
    orderBy: { createdAt: "desc" },
    include: {
      user: { include: { profile: true } },
      citation: true,
    },
  });
}

export async function listUserMargins(prisma: PrismaClient, userId: string) {
  return prisma.margin.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    include: {
      user: { include: { profile: true } },
      citation: true,
      blog: { include: { user: { include: { profile: true } } } },
    },
  });
}

export async function createMargin(
  prisma: PrismaClient,
  userId: string,
  input: CreateMarginInput,
) {
  const content = input.content.trim();
  if (!content) throw badInput("Margin note cannot be empty.");

  const blog = await prisma.blog.findUnique({
    where: { id: input.blogId },
    include: { body: true },
  });

  if (!blog || !blog.body) throw notFound("Blog not found.");
  const blogBodyId = blog.body.id;

  return prisma.$transaction(async (tx) => {
    let citationId: string | null = null;

    if (input.citationId) {
      const existingById = await tx.citation.findFirst({
        where: { id: input.citationId, blogBodyId },
      });
      if (!existingById) {
        throw notFound("Citation not found for this blog.");
      }
      citationId = existingById.id;
    } else if (input.citation && input.citation.text.trim()) {
      const text = input.citation.text.trim();
      const startOffset =
        typeof input.citation.startOffset === "number" ? input.citation.startOffset : null;
      const endOffset =
        typeof input.citation.endOffset === "number" ? input.citation.endOffset : null;
      const paragraphIndex =
        typeof input.citation.paragraphIndex === "number"
          ? input.citation.paragraphIndex
          : null;

      const existingCitation = await tx.citation.findFirst({
        where: { blogBodyId, text, paragraphIndex, startOffset, endOffset },
      });

      if (existingCitation) {
        citationId = existingCitation.id;
      } else {
        const created = await tx.citation.create({
          data: { blogBodyId, text, startOffset, endOffset, paragraphIndex },
        });
        citationId = created.id;
      }
    }

    return tx.margin.create({
      data: {
        blogId: blog.id,
        blogBodyId,
        userId,
        citationId,
        title: input.title?.trim() || null,
        content,
      },
      include: {
        user: { include: { profile: true } },
        citation: true,
      },
    });
  });
}

export async function updateMargin(
  prisma: PrismaClient,
  userId: string,
  id: string,
  input: UpdateMarginInput,
) {
  const existing = await prisma.margin.findUnique({ where: { id } });
  if (!existing) throw notFound("Margin not found.");
  if (existing.userId !== userId) throw forbidden("You can only edit your own margins.");

  const content = input.content.trim();
  if (!content) throw badInput("Margin note cannot be empty.");

  return prisma.margin.update({
    where: { id },
    data: {
      title: input.title !== undefined ? input.title?.trim() || null : existing.title,
      content,
    },
    include: {
      user: { include: { profile: true } },
      citation: true,
    },
  });
}

export async function deleteMargin(prisma: PrismaClient, userId: string, id: string) {
  const existing = await prisma.margin.findUnique({ where: { id } });
  if (!existing) throw notFound("Margin not found.");
  if (existing.userId !== userId) throw forbidden("You can only delete your own margins.");

  await prisma.margin.delete({ where: { id } });
  return true;
}
