import crypto from "node:crypto";

export function slugify(text: string): string {
  const base = text
    .toLowerCase()
    .trim()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "untitled";
}

export function createUniqueSlug(title: string): string {
  const suffix = crypto.randomBytes(3).toString("hex");
  return `${slugify(title)}-${suffix}`;
}

export function estimateReadingTimeMinutes(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
