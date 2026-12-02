# Production image (Next.js standalone output). Build: docker build -t upsc-test-series .
FROM node:22-bookworm-slim AS deps
WORKDIR /app
COPY package.json package-lock.json prisma.config.ts ./
COPY prisma ./prisma
# postinstall runs `prisma generate` (ADR-0013); it needs the schema and config, not a database.
RUN npm ci

FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
ENV NEXT_TELEMETRY_DISABLED=1
# `npm run build` = prisma generate && next build. The generated client and the pg adapter are traced into
# .next/standalone like any other server dependency.
RUN npm run build

# The Prisma CLI, used only for `migrate deploy` at start-up, installed by itself at the exact lockfile version
# (Prisma 7's CLI has its own dependency tree, so copying node_modules/prisma alone is not enough).
FROM node:22-bookworm-slim AS migrator
WORKDIR /opt/prisma-cli
# OpenSSL must be present BEFORE installing: Prisma picks the schema-engine binary by detecting libssl. Without it, it
# falls back to the openssl-1.1.x build, which can't run on the bookworm (OpenSSL 3) runtime image.
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
COPY package.json /tmp/app/package.json
COPY package-lock.json /tmp/app/package-lock.json
# Same prisma version as the lockfile and the same npm `overrides` as the app (e.g. the patched `effect`), so the
# image's CLI has no advisories the app's audit:gate already rejected.
RUN node -e "const a=require('/tmp/app/package.json'),l=require('/tmp/app/package-lock.json'); \
      require('fs').writeFileSync('package.json', JSON.stringify({name:'prisma-cli',private:true, \
      dependencies:{prisma:l.packages['node_modules/prisma'].version}, overrides:a.overrides||{}}))" \
  && npm install --omit=dev --no-audit --no-fund && rm -rf /tmp/app

FROM node:22-bookworm-slim AS runner
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 PORT=3000 HOSTNAME=0.0.0.0
RUN apt-get update && apt-get install -y --no-install-recommends openssl ca-certificates && rm -rf /var/lib/apt/lists/* \
  && groupadd -r app && useradd -r -g app app
COPY --from=build /app/.next/standalone ./
COPY --from=build /app/.next/static ./.next/static
COPY --from=build /app/prisma ./prisma
COPY --from=build /app/prisma.config.ts ./prisma.config.ts
COPY --from=migrator /opt/prisma-cli /opt/prisma-cli
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s CMD node -e "fetch('http://127.0.0.1:3000/api/health').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
# Apply pending migrations, then start. (Run migrations as a separate release step if you scale horizontally.)
CMD ["sh", "-c", "node /opt/prisma-cli/node_modules/prisma/build/index.js migrate deploy && node server.js"]
