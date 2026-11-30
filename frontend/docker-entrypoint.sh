#!/bin/sh
set -e

# Default to port 80 for local docker compose, or use injected PORT from Google Cloud Run (typically 8080)
export PORT="${PORT:-80}"

# Default to internal Docker service networking, or use injected backend Cloud Run URL
export BACKEND_URL="${BACKEND_URL:-http://backend:5001/api/}"

# Ensure trailing slash on BACKEND_URL for clean proxy_pass routing
case "$BACKEND_URL" in
  */) ;;
  *) export BACKEND_URL="${BACKEND_URL}/" ;;
esac

echo "Configuring Nginx with PORT=${PORT} and BACKEND_URL=${BACKEND_URL}..."
envsubst '${PORT} ${BACKEND_URL}' < /etc/nginx/templates/default.conf.template > /etc/nginx/conf.d/default.conf

exec nginx -g "daemon off;"
