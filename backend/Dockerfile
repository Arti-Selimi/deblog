FROM node:22-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./

RUN corepack enable && pnpm install --frozen-lockfile

COPY prisma ./prisma
COPY prisma.config.ts ./
COPY tsconfig.json ./
COPY src ./src

RUN pnpm exec prisma generate

EXPOSE 8000

CMD ["sh", "-c", "pnpm exec prisma migrate deploy && pnpm start"]
