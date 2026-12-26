#!/usr/bin/env bash
# Move skills we no longer use out of the shared folders. Nothing is deleted:
# they go to ~/.agents/skills-archive, and moving a folder back restores it.
#
#   scripts/archive-old-skills.sh            show what would move
#   scripts/archive-old-skills.sh --apply    move it
set -euo pipefail

# Replaced by the hz skills
workflow="implement implement-spec to-spec triage standards-spec-review
  setup-matt-pocock-skills grill-with-docs codebase-design
  improve-codebase-architecture prototype linear pr"

# Cloudflare products no project uses. cloudflare, wrangler and turnstile-spin stay.
cloudflare="agents-sdk cf-cli cloudflare-email-service durable-objects
  nextjs-on-cloudflare workers-best-practices workers-profiling"

# Video and motion. Copy one into a project's .claude/skills when it needs it.
media="gsap-core gsap-performance gsap-plugins gsap-react gsap-scrolltrigger
  gsap-timeline gsap-utils hyperframes hyperframes-animation hyperframes-audio
  hyperframes-cli hyperframes-core hyperframes-creative hyperframes-keyframes
  hyperframes-registry hyperframes-studio media-use higgsfield-generate
  higgsfield-marketplace-cards higgsfield-product-photoshoot higgsfield-soul-id
  animate animation-vocabulary emil-design-eng find-animation-opportunities
  improve-animations review-animations"

apply=false
[[ "${1:-}" == "--apply" ]] && apply=true
archive="$HOME/.agents/skills-archive"
count=0

for name in $workflow $cloudflare $media; do
  for root in .claude .agents; do
    src="$HOME/$root/skills/$name"
    [[ -e "$src" || -L "$src" ]] || continue
    dest="$archive/$root/$name"
    if [[ -e "$dest" || -L "$dest" ]]; then
      echo "Skipped $src: already in the archive." >&2
      continue
    fi
    count=$((count + 1))
    if $apply; then
      mkdir -p "$(dirname "$dest")"
      mv "$src" "$dest"
      echo "Moved $src"
    else
      echo "Would move $src"
    fi
  done
done

if $apply; then
  echo "$count moved to $archive"
else
  echo "$count to move. Run again with --apply to do it."
fi
