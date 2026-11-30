# ==========================================
# Stage 1: Build the React + Vite Frontend
# ==========================================
FROM node:20-alpine AS builder

WORKDIR /app

# Install all dependencies (including devDependencies required for vite build)
COPY package*.json ./
RUN npm ci

# Copy application code
COPY . .

# Build argument for API URL if custom external host is baked into build
ARG VITE_API_URL=""
ENV VITE_API_URL=$VITE_API_URL

# Build the production static distribution
RUN npm run build

# ==========================================
# Stage 2: Serve with Nginx Alpine
# ==========================================
FROM nginx:1.27-alpine AS production

# Install gettext for envsubst template processing (built-in on alpine)
COPY default.conf.template /etc/nginx/templates/default.conf.template
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Copy production build artifacts from builder stage
COPY --from=builder /app/dist /usr/share/nginx/html

# Expose both standard HTTP (80) and Cloud Run HTTP (8080)
EXPOSE 80 8080

# Health check verifying Nginx is actively responding on active PORT
HEALTHCHECK --interval=20s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:${PORT:-80}/healthz || exit 1

ENTRYPOINT ["/docker-entrypoint.sh"]
