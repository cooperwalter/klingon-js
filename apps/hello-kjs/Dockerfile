# syntax=docker/dockerfile:1
FROM node:22-alpine AS build
WORKDIR /app

# Copy monorepo manifests
COPY package.json package-lock.json ./
COPY packages/klingon-js/package.json packages/klingon-js/package.json
COPY apps/hello-kjs/package.json apps/hello-kjs/package.json

RUN npm ci

# Copy sources
COPY packages/klingon-js packages/klingon-js
COPY apps/hello-kjs apps/hello-kjs

RUN npm run -w klingon-js build \
 && npm run -w hello-klingon-js build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production

COPY --from=build /app/apps/hello-kjs/dist/server.js ./server.js

EXPOSE 3000
CMD ["node", "server.js"]
