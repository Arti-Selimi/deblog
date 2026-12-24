import type { PrismaClient } from "../../generated/client.ts";

export function getHealthStatus() {
  return { status: "healthy" as const };
}

export async function checkDatabaseHealth(prisma: PrismaClient): Promise<string> {
  await prisma.$queryRaw`SELECT 1`;
  return "healthy";
}
