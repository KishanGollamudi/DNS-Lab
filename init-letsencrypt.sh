#!/usr/bin/env sh
set -eu

DOMAIN="${CERTBOT_DOMAIN:-rakeshdevops.duckdns.org}"
EMAIL="${CERTBOT_EMAIL:-}"
TOKEN="${DUCKDNS_TOKEN:-}"

if [ -z "$EMAIL" ] || [ -z "$TOKEN" ]; then
  echo "Set DUCKDNS_TOKEN and CERTBOT_EMAIL before running this script."
  echo "Example: DUCKDNS_TOKEN=token CERTBOT_EMAIL=me@example.com ./init-letsencrypt.sh"
  exit 1
fi

mkdir -p nginx/ssl

docker run --rm \
  -v "$(pwd)/nginx/ssl:/etc/letsencrypt" \
  -e DUCKDNS_TOKEN="$TOKEN" \
  infinityofspace/certbot_dns_duckdns:latest \
  certonly --dns-duckdns --non-interactive --agree-tos --email "$EMAIL" -d "$DOMAIN"

ln -sfn "live/${DOMAIN}/fullchain.pem" nginx/ssl/fullchain.pem
ln -sfn "live/${DOMAIN}/privkey.pem" nginx/ssl/privkey.pem

docker compose exec nginx-reverse-proxy nginx -s reload >/dev/null 2>&1 || true

echo "Certificate ready for ${DOMAIN}."
