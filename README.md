# Horaizen skills

Four skills that take an idea to a recorded pull request. You decide at the start and judge at the end. Agents do the middle.

```
idea → hz-plan → hz-mock → you approve → hz-build → hz-ship → you watch the video
```

| Skill | What you get | Model |
| --- | --- | --- |
| [hz-plan](skills/hz-plan/SKILL.md) | One page built around a goal and a demo, checked once by the other model. Turns "make it nicer" into named changes | Opus 5.6 (xhigh) or Astra 6.3 (high) |
| [hz-mock](skills/hz-mock/SKILL.md) | A clickable mock from real components, only when there is a new screen | Same session as the plan |
| [hz-build](skills/hz-build/SKILL.md) | The plan, built slice by slice | GPT-6.2 Sol |
| [hz-ship](skills/hz-ship/SKILL.md) | Checks and a PR with a video of the new flow and before and after images | Sonnet 5.6 or Terra 6.1, with Haiku 5.5 or Luna 6 recording |

Small fixes skip the plan. Ask for the fix and open the PR.

## Set up

```bash
git clone git@github.com:horaizen-eu/horaizen-skills.git
cd horaizen-skills && scripts/link.sh
```

Restart Claude Code and Codex. Start with `/hz-plan <idea>` in Claude Code or `$hz-plan <idea>` in Codex.

You need both CLIs signed in for the second opinion, and GitHub CLI 2.99 or newer to attach videos and images. Orca is optional.

## The ideas behind it

- **Demo first.** The first PR is something you can click. Foundations come when the demo needs them.
- **Slices you can see.** Every step ends with something on screen, so a wrong turn shows up early.
- **Borrow the interface.** Missing pieces come from [SmoothUI](https://smoothui.dev), matched to the job by [one guide](skills/hz-mock/SMOOTHUI.md) that planning, mocking and building all read.
- **Think once.** One round of questions, one review of the plan, one full run of the checks.
- **Rules live in the repo.** These skills say how we work. Each project's `AGENTS.md` says how its code works.

The shape borrows from [Matt Pocock's skills](https://github.com/mattpocock/skills): small files you can read, change and combine.
