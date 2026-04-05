# Stage 1: Base - Use alpine as a smaller base image
FROM node:20-alpine AS base

# Stage 2: Dependencies
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Copy root package management files
COPY package.json package-lock.json ./
# Copy workspace package.json files to leverage Docker's layer caching
COPY apps/storefront/package.json ./apps/storefront/
COPY apps/admin/package.json ./apps/admin/
COPY apps/vendor-dashboard/package.json ./apps/vendor-dashboard/
COPY backend/medusa-server/package.json ./backend/medusa-server/

# Install dependencies (respects monorepo structure)
RUN npm ci --prefer-offline --no-audit

# Stage 3: Builder - Perform the actual build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# ARGs for Next.js build-time variables (must be present at build time to be baked in)
ARG NEXT_PUBLIC_MEDUSA_BACKEND_URL
ARG NEXTAUTH_URL
ARG NEXT_PUBLIC_API_URL

# Set as ENVs so Next.js can pick them up during 'npm run build'
ENV NEXT_PUBLIC_MEDUSA_BACKEND_URL=${NEXT_PUBLIC_MEDUSA_BACKEND_URL}
ENV NEXTAUTH_URL=${NEXTAUTH_URL}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_TELEMETRY_DISABLED=1

# Build the storefront
RUN npm run build --workspace=storefront

# Stage 4: Runner - Final minimal production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1

# Create a non-root user for security
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

# Copy essential files for standalone output
# (Must have output: 'standalone' in next.config.js)
COPY --from=builder /app/apps/storefront/public ./apps/storefront/public
COPY --from=builder /app/apps/storefront/.next/standalone ./
COPY --from=builder /app/apps/storefront/.next/static ./apps/storefront/.next/static

# Set correct permissions
RUN chown -R nextjs:nodejs ./

USER nextjs

# Railway provides PORT as an environment variable (often 8080)
# Next.js standalone server respects PORT variable naturally
EXPOSE 3000
ENV PORT=3000

# Next.js standalone server lives at [path_to_app]/server.js
CMD ["node", "apps/storefront/server.js"]