import type { PrismaClient } from "../../generated/client.ts";
import { badInput, forbidden, notFound } from "../../utils/errors.ts";

export interface CreateReviewInput {
  blogId: string;
  rating?: number | null;
  content: string;
}

export interface UpdateReviewInput {
  rating?: number | null;
  content: string;
}

function validateRating(rating: number | null) {
  if (rating !== null && (rating < 1 || rating > 5 || !Number.isInteger(rating))) {
    throw badInput("Rating must be an integer between 1 and 5.");
  }
}

export async function listBlogReviews(prisma: PrismaClient, blogId: string) {
  return prisma.review.findMany({
    where: { blogId },
    orderBy: { createdAt: "desc" },
    include: { user: { include: { profile: true } } },
  });
}

export async function createReview(
  prisma: PrismaClient,
  userId: string,
  input: CreateReviewInput,
) {
  const content = input.content.trim();
  if (!content) throw badInput("Review content cannot be empty.");

  const rating = input.rating ?? null;
  validateRating(rating);

  const blog = await prisma.blog.findUnique({ where: { id: input.blogId } });
  if (!blog) throw notFound("Blog not found.");

  return prisma.review.create({
    data: { blogId: blog.id, userId, rating, content },
    include: { user: { include: { profile: true } } },
  });
}

export async function updateReview(
  prisma: PrismaClient,
  userId: string,
  id: string,
  input: UpdateReviewInput,
) {
  const existing = await prisma.review.findUnique({ where: { id } });
  if (!existing) throw notFound("Review not found.");
  if (existing.userId !== userId) throw forbidden("You can only edit your own reviews.");

  const content = input.content.trim();
  if (!content) throw badInput("Review content cannot be empty.");

  const rating = input.rating !== undefined ? input.rating : existing.rating;
  validateRating(rating);

  return prisma.review.update({
    where: { id },
    data: { rating, content },
    include: { user: { include: { profile: true } } },
  });
}

export async function deleteReview(prisma: PrismaClient, userId: string, id: string) {
  const existing = await prisma.review.findUnique({ where: { id } });
  if (!existing) throw notFound("Review not found.");
  if (existing.userId !== userId) throw forbidden("You can only delete your own reviews.");

  await prisma.review.delete({ where: { id } });
  return true;
}
