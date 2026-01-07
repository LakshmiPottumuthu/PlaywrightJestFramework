# -------- Base image --------
FROM 243922221670.dkr.ecr.us-east-1.amazonaws.com/docker-hub/library/node:20-alpine AS base
WORKDIR /app
RUN apk add --no-cache libc6-compat && apk update

# Install pnpm globally (avoid Corepack issues)
RUN npm install -g pnpm@9.12.0


# -------- Builder: prune recruiter workspace --------
FROM base AS builder
WORKDIR /app

ARG GITHUB_TOKEN

COPY turbo.json pnpm-lock.yaml package.json ./
COPY apps/recruiter/package.json apps/recruiter/
COPY packages ./packages

RUN echo "@cv-library:registry=https://npm.pkg.github.com/" > .npmrc \
    && echo "//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}" >> .npmrc

COPY . .
RUN npx turbo prune --scope=recruiter --docker


# -------- Installer: install deps & build --------
FROM base AS installer
WORKDIR /app

ARG GITHUB_TOKEN

COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/pnpm-lock.yaml ./pnpm-lock.yaml

# Install deps with auth (then remove .npmrc)
RUN echo "@cv-library:registry=https://npm.pkg.github.com/" > .npmrc \
    && echo "//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}" >> .npmrc \
    && pnpm install --frozen-lockfile \
    && rm -f .npmrc

COPY --from=builder /app/out/full/ .

# Ensure `.env.staging` is copied BEFORE `next build`
ARG APP_ENV
COPY --from=builder /app/apps/recruiter/.env.${APP_ENV} ./apps/recruiter/.env

RUN pnpm turbo run build --filter=recruiter...


# -------- Runner: minimal production image --------
FROM 243922221670.dkr.ecr.us-east-1.amazonaws.com/docker-hub/library/node:20-alpine AS runner
WORKDIR /app

RUN addgroup --system --gid 1001 nodejs \
    && adduser --system --uid 1001 nextjs

# Ensure Next.js cache dir exists and is writable
RUN mkdir -p /app/apps/recruiter/.next/cache && chown -R nextjs:nodejs /app

ENV NODE_ENV=production
ENV PORT=3000

COPY --from=installer /app/apps/recruiter/.next/standalone ./ 
COPY --from=installer /app/apps/recruiter/.next/static ./apps/recruiter/.next/static
COPY --from=installer /app/apps/recruiter/public ./apps/recruiter/public

COPY --from=installer --chown=nextjs:nodejs /app/apps/recruiter/.env* ./apps/recruiter

WORKDIR /app/apps/recruiter

USER nextjs

EXPOSE 3000
CMD ["node", "server.js"]
