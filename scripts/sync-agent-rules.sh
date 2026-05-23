#!/usr/bin/env bash

set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE="$REPO_ROOT/AGENTS.md"

if [[ ! -f "$SOURCE" ]]; then
  echo "Error: AGENTS.md not found at $SOURCE" >&2
  exit 1
fi

resolve_imports() {
  while IFS= read -r line || [[ -n "$line" ]]; do
    line="${line%$'\r'}"
    if [[ "$line" =~ ^@(.+)$ ]]; then
      local import_path="${BASH_REMATCH[1]}"
      local resolved="$REPO_ROOT/$import_path"
      if [[ -f "$resolved" ]]; then
        cat "$resolved"
        echo ""
      else
        echo "<!-- Import not found: $import_path -->"
      fi
    else
      echo "$line"
    fi
  done < "$SOURCE"
}

RESOLVED_CONTENT="$(resolve_imports)"

HEADER="<!-- AUTO-GENERATED from AGENTS.md -- do not edit directly.
     Run \`bash scripts/sync-agent-rules.sh\` to regenerate. -->"

write_file() {
  local target="$1"
  local content="$2"
  mkdir -p "$(dirname "$target")"
  printf '%s\n\n%s\n' "$HEADER" "$content" > "$target"
  echo "  \u2713 $target"
}

echo "Syncing agent rules from AGENTS.md..."

write_file "$REPO_ROOT/.github/copilot-instructions.md" "$RESOLVED_CONTENT"
write_file "$REPO_ROOT/.clinerules" "$RESOLVED_CONTENT"

CONTINUE_FRONTMATTER="---
description: Project conventions for AI Website Clone Template
alwaysApply: true
---"
write_file "$REPO_ROOT/.continue/rules/project.md" "$CONTINUE_FRONTMATTER
$RESOLVED_CONTENT"

write_file "$REPO_ROOT/.amazonq/rules/project.md" "$RESOLVED_CONTENT"

echo ""
echo "Done. Generated files are committed to the repo but sourced from AGENTS.md."
echo "Edit AGENTS.md, then re-run this script to update all agent configs."
