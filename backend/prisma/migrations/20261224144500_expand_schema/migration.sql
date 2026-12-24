-- AlterTable Profile
ALTER TABLE "Profile" ADD COLUMN     "bio" TEXT,
ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "displayName" TEXT NOT NULL DEFAULT 'Reader',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "username" TEXT;

-- Populate username for any existing rows before making it NOT NULL & UNIQUE
UPDATE "Profile" SET "username" = 'reader-' || substr("id", 1, 8) WHERE "username" IS NULL;

ALTER TABLE "Profile" ALTER COLUMN "displayName" DROP DEFAULT,
ALTER COLUMN "updatedAt" DROP DEFAULT,
ALTER COLUMN "username" SET NOT NULL;

CREATE UNIQUE INDEX "Profile_username_key" ON "Profile"("username");

-- AlterTable Blog
ALTER TABLE "Blog" ADD COLUMN     "category" TEXT NOT NULL DEFAULT 'Essay',
ADD COLUMN     "published" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "slug" TEXT,
ADD COLUMN     "subtitle" TEXT,
ADD COLUMN     "tags" TEXT[] DEFAULT ARRAY[]::TEXT[];

UPDATE "Blog" SET "slug" = lower(regexp_replace("title", '[^a-zA-Z0-9]+', '-', 'g')) || '-' || substr("id", 1, 6) WHERE "slug" IS NULL;

ALTER TABLE "Blog" ALTER COLUMN "slug" SET NOT NULL;

CREATE UNIQUE INDEX "Blog_slug_key" ON "Blog"("slug");
CREATE INDEX "Blog_userId_idx" ON "Blog"("userId");
CREATE INDEX "Blog_createdAt_idx" ON "Blog"("createdAt");

-- AlterTable Citation
ALTER TABLE "Citation" ADD COLUMN     "endOffset" INTEGER,
ADD COLUMN     "paragraphIndex" INTEGER,
ADD COLUMN     "startOffset" INTEGER;

CREATE INDEX "Citation_blogBodyId_idx" ON "Citation"("blogBodyId");

-- AlterTable Margin
CREATE INDEX "Margin_blogId_idx" ON "Margin"("blogId");
CREATE INDEX "Margin_userId_idx" ON "Margin"("userId");
CREATE INDEX "Margin_citationId_idx" ON "Margin"("citationId");

-- AlterTable Review
ALTER TABLE "Review" ADD COLUMN     "rating" INTEGER;

CREATE INDEX "Review_blogId_idx" ON "Review"("blogId");
CREATE INDEX "Review_userId_idx" ON "Review"("userId");

-- Update Foreign Keys to Cascade on delete
ALTER TABLE "Profile" DROP CONSTRAINT "Profile_userId_fkey";
ALTER TABLE "Profile" ADD CONSTRAINT "Profile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Blog" DROP CONSTRAINT "Blog_userId_fkey";
ALTER TABLE "Blog" ADD CONSTRAINT "Blog_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "BlogBody" DROP CONSTRAINT "BlogBody_blogId_fkey";
ALTER TABLE "BlogBody" ADD CONSTRAINT "BlogBody_blogId_fkey" FOREIGN KEY ("blogId") REFERENCES "Blog"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Margin" DROP CONSTRAINT "Margin_blogId_fkey";
ALTER TABLE "Margin" ADD CONSTRAINT "Margin_blogId_fkey" FOREIGN KEY ("blogId") REFERENCES "Blog"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Margin" DROP CONSTRAINT "Margin_userId_fkey";
ALTER TABLE "Margin" ADD CONSTRAINT "Margin_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Margin" DROP CONSTRAINT "Margin_blogBodyId_fkey";
ALTER TABLE "Margin" ADD CONSTRAINT "Margin_blogBodyId_fkey" FOREIGN KEY ("blogBodyId") REFERENCES "BlogBody"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Review" DROP CONSTRAINT "Review_blogId_fkey";
ALTER TABLE "Review" ADD CONSTRAINT "Review_blogId_fkey" FOREIGN KEY ("blogId") REFERENCES "Blog"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Review" DROP CONSTRAINT "Review_userId_fkey";
ALTER TABLE "Review" ADD CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Citation" DROP CONSTRAINT "Citation_blogBodyId_fkey";
ALTER TABLE "Citation" ADD CONSTRAINT "Citation_blogBodyId_fkey" FOREIGN KEY ("blogBodyId") REFERENCES "BlogBody"("id") ON DELETE CASCADE ON UPDATE CASCADE;
