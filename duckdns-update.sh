#!/usr/bin/env sh
set -eu

DUCKDNS_DOMAIN="${DUCKDNS_DOMAIN:-rakeshdevops}"
DUCKDNS_TOKEN="${DUCKDNS_TOKEN:-YOUR_DUCKDNS_TOKEN}"

if [ "$DUCKDNS_TOKEN" = "YOUR_DUCKDNS_TOKEN" ]; then
  echo "Set DUCKDNS_DOMAIN and DUCKDNS_TOKEN before running this script."
  echo "Example: DUCKDNS_DOMAIN=rakeshdevops DUCKDNS_TOKEN=token ./duckdns-update.sh"
  exit 1
fi

RESPONSE="$(curl -fsS "https://www.duckdns.org/update?domains=${DUCKDNS_DOMAIN}&token=${DUCKDNS_TOKEN}&ip=")"

if [ "$RESPONSE" = "OK" ]; then
  echo "DuckDNS updated for ${DUCKDNS_DOMAIN}.duckdns.org"
else
  echo "DuckDNS update failed: ${RESPONSE}" >&2
  exit 1
fi
