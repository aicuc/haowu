#!/usr/bin/env bash
# Deploy HaoWu (恰物) to haowu.hicuc.com via key-based SSH (no password prompts).
set -euo pipefail

cd "$(dirname "$0")/.."
TARGET_HOST="${DEPLOY_HOST:-hicuc-prod}"

npm test

BUNDLE="$(mktemp -t haowu-bundle)"
trap 'rm -f "$BUNDLE"' EXIT

COPYFILE_DISABLE=1 tar --no-xattrs -czf "$BUNDLE" --exclude='._*' package.json README.md LICENSE site server tests

scp -o BatchMode=yes "$BUNDLE" "$TARGET_HOST:/tmp/haowu-bundle.tar.gz"
ssh -o BatchMode=yes "$TARGET_HOST" '
  set -euo pipefail
  mkdir -p /opt/haowu /opt/haowu/data /srv/haowu
  tar xzf /tmp/haowu-bundle.tar.gz -C /opt/haowu
  rm -f /tmp/haowu-bundle.tar.gz
  rm -rf /srv/haowu/*
  cp -R /opt/haowu/site/. /srv/haowu/
  chown -R caddy:caddy /srv/haowu
  systemctl restart haowu
  sleep 2
  systemctl is-active --quiet haowu
  curl -fsS http://127.0.0.1:8916/api/health
  echo ""
'
