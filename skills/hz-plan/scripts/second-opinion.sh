#!/usr/bin/env bash
# Ask the other model to review a plan once, read-only.
# Usage: second-opinion.sh <astra|opus> <plan.md>
set -euo pipefail

ASTRA="${HZ_ASTRA_MODEL:-gpt-6.3-astra}"
OPUS="${HZ_OPUS_MODEL:-claude-opus-5-6}"

reviewer="${1:-}"
plan="${2:-}"
if [[ ! "$reviewer" =~ ^(astra|opus)$ || ! -f "$plan" ]]; then
  echo "Usage: second-opinion.sh <astra|opus> <plan.md>" >&2
  exit 2
fi

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
prompt="$(cat "$here/../REVIEW.md")

Plan: $plan"

if [[ "$reviewer" == astra ]]; then
  codex exec --model "$ASTRA" --config 'model_reasoning_effort="high"' \
    --sandbox read-only "$prompt" </dev/null
else
  claude -p "$prompt" --model "$OPUS" --effort xhigh \
    --tools "Read,Grep,Glob" </dev/null
fi
