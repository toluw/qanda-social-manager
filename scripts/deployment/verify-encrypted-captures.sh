#!/usr/bin/env bash
# Streams plaintext into validators only; never writes decrypted backup files.
# Archive integrity checks are not a database restore test.
set -euo pipefail
require_uploads=0
if [[ "${1:-}" == "--require-uploads" ]]; then
  require_uploads=1
  shift
fi
[[ $# == 2 ]] || { echo 'Usage: verify-encrypted-captures.sh [--require-uploads] BACKUP_DIRECTORY AGE_IDENTITY' >&2; exit 2; }
backup_directory=$1
backup_identity=$2
shasum -a 256 -c "$backup_directory/SHA256SUMS"
for capture_name in application.pgcustom temporal.pgcustom; do
  age -d -i "$backup_identity" "$backup_directory/$capture_name.age" |
    python3 -c 'import sys; signature=sys.stdin.buffer.read(5); assert signature == b"PGDMP", "Invalid PostgreSQL archive header"; import shutil; shutil.copyfileobj(sys.stdin.buffer, open("/dev/null", "wb"))'
  printf 'Decryption and PostgreSQL archive header verified: %s\n' "$capture_name"
done
if [[ -e "$backup_directory/uploads-config.tar.age" ]]; then
  age -d -i "$backup_identity" "$backup_directory/uploads-config.tar.age" | tar -tf - > /dev/null
  printf 'Decryption and tar structure verified: %s\n' "uploads-config.tar"
elif [[ "$require_uploads" == 1 ]]; then
  echo 'Missing required uploads-config.tar.age (--require-uploads)' >&2
  exit 1
else
  printf 'Note: uploads-config.tar.age omitted (manifest-only backup)\n'
fi
age -d -i "$backup_identity" "$backup_directory/deployment-config.tar.age" | tar -tf - > /dev/null
printf 'Decryption and tar structure verified: %s\n' "deployment-config.tar"
for capture_name in application-globals.sql temporal-globals.sql; do
  age -d -i "$backup_identity" "$backup_directory/$capture_name.age" > /dev/null
  printf 'Authenticated decryption verified: %s\n' "$capture_name"
done
if [[ -e "$backup_directory/uploads-config-manifest.txt.age" ]]; then
  age -d -i "$backup_identity" "$backup_directory/uploads-config-manifest.txt.age" > /dev/null
  printf 'Authenticated decryption verified: %s\n' "uploads-config-manifest.txt"
fi
printf '%s\n' 'Integrity checks passed. Database restore, Redis and Elasticsearch recovery remain separate requirements.'
