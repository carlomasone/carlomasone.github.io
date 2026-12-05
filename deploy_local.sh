#!/bin/sh
set -eu

project_dir=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
cd "$project_dir"

if ! command -v docker >/dev/null 2>&1; then
  printf '%s\n' 'Docker is required to run the local preview.' >&2
  exit 1
fi

if ! docker info >/dev/null 2>&1; then
  if [ "$(uname -s)" != Darwin ]; then
    printf '%s\n' 'Start the Docker daemon and run this script again.' >&2
    exit 1
  fi

  printf '%s\n' 'Opening Docker Desktop and waiting for Docker to start…'
  if ! open -a Docker; then
    printf '%s\n' 'Open Docker Desktop manually, then run this script again.' >&2
    exit 1
  fi

  remaining=120
  until docker info >/dev/null 2>&1; do
    if [ "$remaining" -le 0 ]; then
      printf '%s\n' 'Docker did not become ready. Check Docker Desktop and run this script again.' >&2
      exit 1
    fi
    sleep 2
    remaining=$((remaining - 2))
  done
fi

if docker compose ps --all --status running --format '{{.Ports}}' jekyll | grep -q ':8080->8080/tcp'; then
  printf '%s\n' 'The preview is already starting or running at http://127.0.0.1:8080/.'
  exit 0
fi

printf '%s\n' 'Starting Jekyll. When you see “Server running”, open http://127.0.0.1:8080/.'
exec docker compose run --rm -e BUNDLE_FROZEN=true \
  -p 127.0.0.1:8080:8080 -p 127.0.0.1:35729:35729 \
  jekyll bundle exec jekyll serve --config _config.yml,_config_local.yml \
  --host 0.0.0.0 --port 8080 --livereload --force_polling
