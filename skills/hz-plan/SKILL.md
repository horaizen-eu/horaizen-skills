---
name: hz-plan
description: Turn a product idea or feature request into a one-page plan built around a demo.
argument-hint: "<idea, or Linear ticket>"
disable-model-invocation: true
---

# Plan

Plan the smallest thing the user can watch working. The plan fits on one page, and a builder who was not here can follow it without asking anything.

If three or more PRs are already waiting for the user (`gh pr list`), show them first and offer to go through those instead.

## 1. Look

- **Feature:** read `AGENTS.md` and the code closest to the change. Find one existing feature to copy.
- **New project:** read [NEW-PROJECT.md](NEW-PROJECT.md) first.

Done when you can name the files to change and the feature to copy.

## 2. Ask once

If the ask leans on a feeling ("beautiful", "realistic", "smooth", "clean"), read [WORDS.md](WORDS.md) before you write to the user. Its named moves go in the message below as one of the numbered questions.

Open with the goal as you understand it, in one sentence: who can do what afterwards, and why it matters. Then send every question whose answer would change the plan in the same message, numbered, each with the answer you recommend. Look facts up yourself; only decisions go to the user. Where they skip a question, take your recommendation. If they correct the goal, redo the questions once.

## 3. Write

Save to `plans/<slug>.md`. If there is a Linear ticket, link the plan there.

```markdown
# <Name>

**Demo:** the clicks, start to finish, that prove it works. One flow, under a minute.
**Goal:** who can do what afterwards, and why it matters.
**Risk:** normal, or high and why.

## Decisions
## Slices
1. <what is on screen when this is done>: files, pattern to copy
## Checks
## Faked for now
## Later
```

- **Slices:** five at most, each ending in something visible. Slice 1 makes the whole demo clickable with faked parts. Later slices replace the fakes. When a slice needs an interface piece the repo lacks, pick it from [SMOOTHUI.md](../hz-mock/SMOOTHUI.md) and name it in the slice, such as `@smoothui/animated-stepper`.
- **Checks:** three to seven things someone can see or run.
- **Later:** everything you cut. If the plan runs past a page, the demo is too big, so cut more.
- **High risk:** money, sign-in, one customer seeing another's data, migrations on live data, or availability.

## 4. Second opinion

The other model reviews the plan once. From this skill's folder:

```bash
scripts/second-opinion.sh astra plans/<slug>.md   # when Claude planned
scripts/second-opinion.sh opus plans/<slug>.md    # when Codex planned
```

Apply the findings you agree with. Tell the user in one line about any you reject. There is no second round.

## 5. Approve

If the demo has a new screen, call the Skill tool with "hz-mock" now, so the user approves the plan and the screens together.

Show the demo, decisions, cuts, risk and mock link, then wait for a yes. After it, commit the plan on `feat/<slug>` and start the builder in a fresh session:

```bash
orca agent launch --agent codex --model gpt-6.2-sol --effort medium \
  --prompt "Use the hz-build skill on plans/<slug>.md"
```

Outside Orca, give the user the same prompt to paste into a new Codex or Claude Code session.
