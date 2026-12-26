# New project

The first PR is a demo the user can click. It is not a foundation.

## Pick the start from the demo

- **Nothing to sign in to or save:** a static site. Delete the server parts of the template.
- **Needs accounts or saved data:** the SaaS template, with only what the demo touches.

## Strip first

Slice 1 begins by deleting every template module the demo does not use, such as billing, AI chat, admin, leads, blog and docs. Take its packages, tests, env variables and instructions too. Commit once the build passes. Code that stays gets read, tested and maintained by every later session.

## Get the look for free

Take buttons, forms, dialogs, charts and page sections from [SMOOTHUI.md](../hz-mock/SMOOTHUI.md), and set the project's own accent colour in slice 1. The demo then looks finished without a design phase.

## Fake what is slow

Fake third-party approvals, webhooks, background jobs and email. Show their result on screen and list each one under **Faked for now**.

**The exception is the thing you are least sure will work.** If the product depends on it, such as a pass updating on a real phone, prove it first in a spike: one script, hard-coded data, no database, no accounts. It answers yes or no, then gets thrown away.

## Leave for later

Roles, audit trails, retries, rate limits, telemetry and extra docs go under **Later**.

Before real customer data or real money goes in, the security and privacy items under **Later** become their own plan, marked high risk.

## First three PRs

1. The demo, clickable from start to finish.
2. The demo, live at a URL.
3. Whatever the user criticised after watching it.
