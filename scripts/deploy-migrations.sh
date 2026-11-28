#!/usr/bin/env bash
# scripts/deploy-migrations.sh
# Pushes supabase/migrations/ (001-010) to a remote Supabase project via the CLI.
# Usage: ./scripts/deploy-migrations.sh <PROJECT_ID>
# Prerequisites: supabase CLI installed + logged in (supabase login)

set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: $0 <PROJECT_ID>"
  echo "  PROJECT_ID  your Supabase project ref (e.g. abcdefghijklmnop)"
  exit 1
fi

PROJECT_ID="$1"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "==> Linking to Supabase project: $PROJECT_ID"
supabase link --project-ref "$PROJECT_ID"

echo "==> Pushing migrations from supabase/migrations/"
supabase db push --linked

echo "==> Verifying schema is up to date (db diff should show no drift)"
supabase db diff --linked

echo "==> Done. Migrations applied and verified."