#!/bin/sh
# Rebuilds the Typesense search index of gocker.org/docs with Typesense's DocSearch scraper.
# Needs Docker and a .env file (or the file given as the first argument) with:
#   TYPESENSE_API_KEY=... TYPESENSE_HOST=... TYPESENSE_PORT=443 TYPESENSE_PROTOCOL=https
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
env_file=${1:-"$root/.env"}
if [ ! -f "$env_file" ]; then
  echo "Write the TYPESENSE_* settings into $env_file or pass another env file." >&2
  exit 1
fi
docker run --rm -i \
  --env-file "$env_file" \
  -v "$root/scripts/docsearch.json:/tmp/docsearch.json:ro" \
  -e CONFIG=/tmp/docsearch.json \
  typesense/docsearch-scraper:0.12.2
