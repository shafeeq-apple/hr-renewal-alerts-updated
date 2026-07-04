#!/usr/bin/env bash
# generate-migration.sh
# Usage: ./scripts/generate-migration.sh "create employees table"

set -e
if [ -z "$1" ]; then
  echo "Usage: $0 \"migration name\""
  exit 1
fi

npm install -g supabase || true
supabase migration create "$1"

echo "Created migration. Edit the SQL file under supabase/migrations/ and commit."
