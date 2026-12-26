---
name: hz-mock
description: Build a quick clickable mock of the screens in a plan. Use when hz-plan calls for it, or when the user asks for an hz mock.
---

# Mock

Settle what is on each screen and where it goes. Polish comes later.

1. Build every screen in the plan's demo under one throwaway route, `/mock/<slug>`, linked so the user can click through the flow.
2. Use the repo's existing components with believable fake data. For a piece the repo lacks, read [SMOOTHUI.md](SMOOTHUI.md) and install it instead of drawing your own. Keep it to layout: no database, API, or styles and animation of your own. The one exception is the before and after below.
3. Where the layout is a real question, show two versions of that one screen. Everywhere else, pick one.
4. Open it at phone and desktop width and fix what is broken.
5. Give the user the link, screenshots and at most three questions.

When they choose, write the choice under **Decisions** in the plan. Name the SmoothUI components it uses there too. Slice 1 turns the mock into the real screens, then deletes the route and any installed component the choice left unused.

## Before and after

hz-plan asks for this while the user is still choosing a word, before there is a plan. Under `/mock/<slug>`, using the slug the plan will get, show two copies of that one screen: as it is now, and with only that change. New styles and animation are fine here. Leave the real screen alone, and delete the route once they have chosen.
