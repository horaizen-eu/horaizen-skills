---
name: hz-ship
description: Check a built plan, record its demo and open the PR. Use only when an hz plan has been built.
---

# Ship

Show the user that what they asked for works, so they can judge it from the PR alone.

## 1. Check once

Run the repo's lint, typecheck and test commands from `AGENTS.md`, once. Fix what fails. If the same check fails three times, stop and report it.

## 2. Test against the plan

Walk through each item under **Checks** in the browser, as the user would. Judge it by the plan, not by what the code does. Fix small failures and report the rest honestly.

## 3. Record the demo

Choose up to three existing screens the user would notice have changed. Then start a subagent on a cheap model, `haiku` in Claude Code or `gpt-6-luna` in Codex, because this step is mostly clicking and waiting:

```
Follow <this skill's folder>/DEMO.md for plans/<slug>.md.
Before and after: <each screen, how to reach it, and what changed on it>.
```

It returns a video of the new flow and one before and after image per screen. Open the images and the demo's screenshots yourself, and send it back if they miss the change or show an error, a loading state or the wrong page.

## 4. Review, if the risk is high

Ask a fresh GPT-6.2 Sol session to compare the diff with the plan. Fix what is real. One round.

## 5. Open the PR

Push the branch, then:

```bash
gh pr create --title "<type>: <what the user can now do>" --body-file /tmp/pr.md \
  --attach <video.webm> --attach <before-after-1.png>
```

`--attach` needs GitHub CLI 2.99 or newer, and each file must stay under 10 MB. Use the same path in the body and in `--attach`, and GitHub shows the file in that spot.

```markdown
<What you can now do, in one or two sentences.>

## New flow
![](<video.webm>)

## Before and after
**<What changed on this screen.>**
![Before on the left, after on the right](<before-after-1.png>)

## Checks
| Check | Result |

## Not shown
<Faked parts, anything you could not test, and why if there is no before and after.>

## Decided while building

## Undo
<How to roll back. Say so if a migration makes that hard.>
```

Move the Linear ticket to In Review if there is one, and send the user the PR link. Merging and deploying are theirs.
