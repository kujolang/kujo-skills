#!/usr/bin/env bash
set -euo pipefail

repo_root="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
test_root="$(mktemp -d "${TMPDIR:-/tmp}/kujo-skills-XXXXXX")"
trap 'rm -rf -- "$test_root"' EXIT

fixture_repo="$test_root/one-commit"
mkdir -p "$fixture_repo/.github/scripts" "$fixture_repo/config"
cp "$repo_root/.github/scripts/check-kujo-tool-artifacts.sh" "$fixture_repo/.github/scripts/"
cp "$repo_root/config/kujo-tool-artifacts.gitignore" "$fixture_repo/config/"
cp "$repo_root/.gitignore" "$fixture_repo/.gitignore"

git -C "$fixture_repo" init -q
git -C "$fixture_repo" config user.name "Kujo Skills Test"
git -C "$fixture_repo" config user.email "test@example.invalid"
git -C "$fixture_repo" add .github config .gitignore
git -C "$fixture_repo" commit -qm "Create one-commit fixture"

output="$test_root/output.log"
bash "$fixture_repo/.github/scripts/check-kujo-tool-artifacts.sh" > "$output" 2>&1
grep -Fq '[tool-artifacts] OK:' "$output"
if grep -Eq 'fatal:|\[tool-artifacts\] ERROR:' "$output"; then
  echo "single-commit guard emitted an unexpected error" >&2
  cat "$output" >&2
  exit 1
fi

# A root commit has no parent range. The guard must still inspect its tree.
printf '{}\n' > "$fixture_repo/runledger-entry.json"
git -C "$fixture_repo" add -f runledger-entry.json
git -C "$fixture_repo" commit --amend -qm 'Create root fixture with a listed artifact'
if bash "$fixture_repo/.github/scripts/check-kujo-tool-artifacts.sh" > "$output" 2>&1; then
  echo "root commit containing a listed artifact was accepted" >&2
  exit 1
fi
grep -Fq '[tool-artifacts] Artifact path: runledger-entry.json' "$output"
echo "tool artifacts single-commit guard passed"
