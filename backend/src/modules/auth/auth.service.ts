import type { PrismaClient } from "../../generated/client.ts";
import { hashPassword, signToken, verifyPassword } from "../../utils/auth.ts";
import { badInput } from "../../utils/errors.ts";
import { slugify } from "../../utils/slug.ts";

export interface RegisterInput {
  email: string;
  password: string;
  username: string;
  displayName: string;
  bio?: string | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export async function getCurrentUser(prisma: PrismaClient, userId: string | null) {
  if (!userId) return null;
  return prisma.user.findUnique({
    where: { id: userId },
    include: { profile: true },
  });
}

export async function registerUser(prisma: PrismaClient, input: RegisterInput) {
  const email = input.email.trim().toLowerCase();
  const username = slugify(input.username);
  const displayName = input.displayName.trim();
  const password = input.password;

  if (!email || !email.includes("@")) {
    throw badInput("Please provide a valid email address.");
  }
  if (password.length < 6) {
    throw badInput("Password must be at least 6 characters long.");
  }
  if (!username || username.length < 2) {
    throw badInput("Username must be at least 2 characters long.");
  }
  if (!displayName) {
    throw badInput("Display name is required.");
  }

  const existingEmail = await prisma.user.findUnique({ where: { email } });
  if (existingEmail) {
    throw badInput("An account with this email already exists.");
  }

  const existingUsername = await prisma.profile.findUnique({ where: { username } });
  if (existingUsername) {
    throw badInput("That username is already taken.");
  }

  const user = await prisma.user.create({
    data: {
      email,
      password: hashPassword(password),
      profile: {
        create: {
          username,
          displayName,
          bio: input.bio?.trim() || null,
        },
      },
    },
    include: { profile: true },
  });

  return { token: signToken(user), user };
}

export async function loginUser(prisma: PrismaClient, input: LoginInput) {
  const email = input.email.trim().toLowerCase();
  const user = await prisma.user.findUnique({
    where: { email },
    include: { profile: true },
  });

  if (!user || !verifyPassword(input.password, user.password)) {
    throw badInput("Invalid email or password.");
  }

  return { token: signToken(user), user };
}
