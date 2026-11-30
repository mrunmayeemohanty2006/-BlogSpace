# Production Dockerfile for Express.js Backend
FROM node:20-alpine AS base

# Set working directory
WORKDIR /usr/src/app

# Install dependencies (only production packages for lean runtime)
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Copy application source code
COPY . .

# Ensure app runs as unprivileged user
USER node

# Expose backend ports (5001 for local Docker Compose, 8080 for Cloud Run)
EXPOSE 5001 8080

# Health check against Express health endpoint on active PORT
HEALTHCHECK --interval=20s --timeout=5s --start-period=10s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://127.0.0.1:${PORT:-5001}/api/health || exit 1

# Start the application
CMD ["node", "server.js"]
