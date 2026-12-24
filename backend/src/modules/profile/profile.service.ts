import type { PrismaClient } from "../../generated/client.ts";
import { badInput } from "../../utils/errors.ts";
import { slugify } from "../../utils/slug.ts";

export interface UpdateProfileInput {
  displayName?: string | null;
  username?: string | null;
  bio?: string | null;
}

export async function getProfileByUsername(prisma: PrismaClient, username: string) {
  return prisma.profile.findUnique({
    where: { username: username.toLowerCase() },
    include: { user: true },
  });
}

export async function listProfiles(prisma: PrismaClient) {
  return prisma.profile.findMany({
    orderBy: { displayName: "asc" },
    include: { user: true },
  });
}

export async function updateUserProfile(
  prisma: PrismaClient,
  userId: string,
  input: UpdateProfileInput,
) {
  const data: Record<string, unknown> = {};

  if (typeof input.displayName === "string") {
    const displayName = input.displayName.trim();
    if (!displayName) throw badInput("Display name cannot be empty.");
    data.displayName = displayName;
  }

  if (typeof input.username === "string") {
    const username = slugify(input.username);
    if (username.length < 2) throw badInput("Username must be at least 2 characters.");
    const taken = await prisma.profile.findFirst({
      where: { username, NOT: { userId } },
    });
    if (taken) throw badInput("That username is already taken.");
    data.username = username;
  }

  if (input.bio !== undefined) {
    data.bio = input.bio?.trim() || null;
  }

  return prisma.profile.update({
    where: { userId },
    data,
  });
}
