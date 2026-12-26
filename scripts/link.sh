#!/usr/bin/env bash
# Link the skills into Claude Code and Codex. `git pull` then updates them.
set -euo pipefail

repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
for dest in "$HOME/.claude/skills" "$HOME/.agents/skills"; do
  mkdir -p "$dest"
  for src in "$repo"/skills/*/; do
    src="${src%/}"
    [[ -f "$src/SKILL.md" ]] || continue
    target="$dest/$(basename "$src")"
    if [[ -e "$target" && ! -L "$target" ]]; then
      echo "Skipped $target: a real folder is already there." >&2
      continue
    fi
    ln -sfn "$src" "$target"
    echo "Linked $target"
  done
done
