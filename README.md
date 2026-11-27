# Events API rollback lab (student)

Run from the repository root in Bash with Docker Compose v2. Run `bash scripts/prepare.sh` before class. This builds both local releases, starts 1.0.0 and inserts dummy record `event-demo-001` into PostgreSQL. Use a fresh clone and Docker project; keep the same folder throughout. No real credentials or data.

Base URL: `http://127.0.0.1:8112`. Check `/version` and `/api/events`. The lab's `1.1.0` release deliberately fails on the main route while `/version` still works. Both images expect the same `records` table; there is no migration. Do not remove volumes. An existing `APP_IMAGE` shell override must be unset before preparation.

To introduce the fault after capturing baseline: `APP_IMAGE=rollback-events:1.1.0 docker compose up -d --no-deps app`.

Complete `scripts/rollback.sh` and `docs/runbook.md`. Runbook steps should start with setup and end with explicit pass/fail verification. Never use this lab's dummy password in production.
