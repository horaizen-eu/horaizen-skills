# SmoothUI

[SmoothUI](https://smoothui.dev) is the default source for interface pieces a project does not have yet: about 470 animated React components, MIT licensed, copied into the repo as source.

It needs React, Tailwind 4 and a `components.json`. On an Astro site the interactive ones run as React islands. On Tailwind 3 or without React, skip it.

## Choose

1. **The repo already has it:** use that. Two kinds of dialog in one product look like a mistake.
2. **It is in the table:** take that one.
3. **Anything else:** search by the job, not the look. From this skill's folder:

```bash
node scripts/find-ui.mjs "upload a file"
```

In a new project take the primitives from here too, so everything moves the same way.

| The user needs to | Take |
| --- | --- |
| press, confirm, be told | `smooth-button`, `dialog` (has AlertDialog), `toast`, `alert`, `tooltip` |
| confirm something dangerous | `dialog`, or `hold-ring-button` when a slip is costly |
| fill in a form | `field` + `input`, `textarea`, `select`, `combobox`, `checkbox`, `radio-group`, `switch`, `number-field`, `calendar` |
| sign in, enter a code | `auth-form`, `otp-field` |
| go through steps | `animated-stepper` |
| upload files | `animated-file-upload` |
| move around an app | `sidebar`, `tabs`, `breadcrumb`, `pagination`, `command` |
| see details without leaving | `drawer`, `popover`, `preview-card`, `accordion` |
| act on a row | `dropdown-menu`, `context-menu`, `undo-row` |
| wait, or see nothing yet | `skeleton`, `spinner`, `progress`, `empty` |
| pick a quantity | `number-flow` (plus and minus buttons, despite the name) |
| read numbers | `price-flow` (rolls to a new value), `sparkline`, `badge`, `meter`, `gauge` |
| compare over time or parts | `line-chart`, `area-chart`, `bar-chart`, `pie-chart`, `funnel-chart`, `heatmap-chart` |
| plan work | `gantt-chart` |
| watch a list change | `animated-list` |
| talk to an AI | `ai-conversation`, `ai-message`, `ai-response`, `ai-prompt-input`, `ai-tool-call`, `ai-approval`, `ai-sources` |
| be sold to | blocks: `header-*`, `logo-cloud-*`, `features-*`, `stats-*`, `testimonials-*`, `pricing-*`, `faq-*`, `cta-*`, `footer-*` |
| buy, browse photos or video | `product-card`, `photo-stack`, `coverflow-carousel`, `video-modal` |

SmoothUI has no data table, kanban board or rich text editor. Use the shadcn `table` for the first, and ask before adding a library for the others.

`dashboard-template` and `chat-template` are whole surfaces and bring 15 to 30 components each. Use one only to start an empty project.

## Keep it calm

- **Product screens:** primitives, charts and quiet motion. No cursor effects, shaders or text animation where people work every day.
- **Marketing pages:** one showpiece per page, in the hero or at the main point. The rest stays still.
- Anything the search marks **heavy** needs a reason. Check it on a phone.
- Anything marked **ignores reduced motion** needs `useReducedMotion` from `motion/react` added after installing.
- Anything marked **demo pictures or people** loads sample faces and photos from someone else's image host, which already refuses some requests. Replace them before the PR.

## Install

Commit first, so the diff shows only what the install did. Add the registry to `components.json`, using the line that matches its `style`:

```json
"registries": { "@smoothui": "https://smoothui.dev/r/{name}.json" }
"registries": { "@smoothui": "https://smoothui.dev/r/radix-nova/{name}.json" }
```

The first is for `base-*` styles, the second for every other style, which means Radix. Their docs suggest `{style}` in the URL, but that fails with a 404 on `new-york`.

```bash
npx shadcn@latest add @smoothui/dialog @smoothui/toast --dry-run
```

Read the file list, then run it again without `--dry-run`. If it wants to overwrite a file you have, stop and look.

## Make it look like this project

The components follow the project's shadcn colours, except their accent, which is SmoothUI pink until you set it. After the first install, add this to `:root` and `.dark` in the global stylesheet:

```css
--brand: var(--primary);
--brand-light: var(--primary);
--brand-lighter: var(--primary);
--brand-secondary: var(--primary);
--brand-ink: var(--primary);
--on-brand: var(--primary-foreground);
```

SmoothUI's own primary is nearly white, so some components use it as a soft background. With a real primary colour that hides icons and turns whole cards solid. After every install, move those to `bg-muted`:

```bash
git ls-files -o --exclude-standard | grep 'components/smoothui/.*tsx$' \
  | xargs perl -pi -e 's{bg-primary\b(?!/[12]\d\b)}{bg-muted}g unless /primary-foreground/'
```

It only touches files you have not committed yet, and leaves light tints such as `bg-primary/15` alone. Then look at each new component in light and dark.

If the project already names its accent, success or warning colours, point these at those. `--brand-ink` is accent text on the page background, so check that it is readable.

Props are in the installed source, under `components/smoothui/<name>/`. The docs page at `https://smoothui.dev/docs/components/<name>.mdx` has the behaviour and keyboard notes; primitives, charts and blocks are under `docs/primitives/`, `docs/charts/` and `docs/blocks/`.
