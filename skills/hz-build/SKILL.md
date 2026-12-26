---
name: hz-build
description: Build an approved plan from plans/, slice by slice. Use only when given an hz plan to build.
---

# Build

The thinking is done and approved. Follow the plan and finish quickly.

1. Read the plan, `AGENTS.md` and the feature the plan says to copy. Open other files as you need them.
2. Build one slice at a time, matching the feature you are copying. Install any `@smoothui/` component the plan names as [SMOOTHUI.md](../hz-mock/SMOOTHUI.md) says, and look there before writing an interface piece from scratch. Look at the result on screen, then commit.
3. Write a test for each rule about money, permissions, dates or stock. Run only that test file. The full checks run once, in hz-ship.
4. Build what the plan says. A better idea goes under **Later**.

Always keep the safety rules in `AGENTS.md`, such as validating input and limiting data to its owner.

## When the plan is wrong

- **Small:** choose, note it under **Decisions**, carry on.
- **Changes the demo, a decision or the risk:** stop and ask once, with your recommendation.

## Done

The demo runs start to finish on this machine. Hand over in a fresh session:

```bash
orca agent launch --agent claude --model sonnet \
  --prompt "Use the hz-ship skill on plans/<slug>.md"
```

Outside Orca, call the Skill tool with "hz-ship".
