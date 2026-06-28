# ── Stage 1: build ────────────────────────────────────────────────────────────
# Node 20 builds the React app into static files (dist/).
FROM node:20-alpine AS builder

WORKDIR /app

# Install deps first (cached layer), then copy the rest and build
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# ── Stage 2: serve ─────────────────────────────────────────────────────────────
# Nginx is tiny and perfect for serving a static SPA.
# The custom nginx.conf handles SPA routing (all paths → index.html).
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
