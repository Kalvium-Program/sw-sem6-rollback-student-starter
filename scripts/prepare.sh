#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for release in 1.0.0 1.1.0; do
  docker build --build-arg "RELEASE=$release" -t "rollback-events:$release" app
done
docker compose up -d --wait --wait-timeout 45
docker compose exec -T db psql -v ON_ERROR_STOP=1 -U practice -d practice <<'SQL'
INSERT INTO records (id, label) VALUES ('event-demo-001', 'Before release') ON CONFLICT (id) DO NOTHING;
SQL
