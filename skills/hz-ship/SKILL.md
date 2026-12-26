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

Copy [demo.spec.ts](demo.spec.ts) into the repo's Playwright folder as `demo-<slug>.spec.ts` and fill in the plan's demo steps. It stays in the repo as the test for this feature.

```bash
DEMO=1 npx playwright test demo-<slug>
```

Open the screenshots it saves and confirm they show the real flow. The video is `test-results/**/video.webm`. If it is missing, run `npx playwright install ffmpeg` and record again.

## 4. Review, if the risk is high

Ask a fresh GPT-6.2 Sol session to compare the diff with the plan. Fix what is real. One round.

## 5. Open the PR

Push the branch, then:

```bash
gh pr create --title "<type>: <what the user can now do>" --body-file /tmp/pr.md --attach <video.webm>
```

`--attach` needs GitHub CLI 2.99 or newer, and the video must stay under 10 MB.

```markdown
<What you can now do, in one or two sentences.>

## Checks
| Check | Result |

## Not in the video
<Faked parts, and anything you could not test.>

## Decided while building

## Undo
<How to roll back. Say so if a migration makes that hard.>
```

Move the Linear ticket to In Review if there is one, and send the user the PR link. Merging and deploying are theirs.
