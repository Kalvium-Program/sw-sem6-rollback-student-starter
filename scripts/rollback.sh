#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
known_good='rollback-events:1.0.0'
# TODO: Check that the known-good image exists locally before changing service.
# TODO: Use APP_IMAGE and Compose to replace only app. Do not restart db.
# TODO: Print the restored version with a bounded HTTP request that fails on HTTP errors.
echo 'Rollback not implemented yet' >&2
exit 1
