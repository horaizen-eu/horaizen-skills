# Record the demo

Make a video of the new flow, plus a before and after image of each screen you were given. Change no product code. If the app is broken, stop and report what you saw.

## 1. Write the two specs

Copy both into the repo's Playwright folder and fill them in:

- [demo.spec.ts](demo.spec.ts) as `demo-<slug>.spec.ts`, with the plan's demo steps. It stays in the repo as the test for this feature.
- [compare.spec.ts](compare.spec.ts) as `compare-<slug>.spec.ts`, with one entry per screen. Box the smallest part that shows the change. Skip this file and step 2 if you were given no screens.

## 2. Run the old version

```bash
git worktree add --detach ../before-<slug> "$(git merge-base origin/<base branch> HEAD)"
```

In that folder, copy over the untracked env files, install, and start the app on a free port. Use the same local data as the new version, so the only difference in the images is the change. Never run migrations or seeds from it. If the old version cannot run against that data, skip the before and after and say why.

## 3. Record

Run both together, because each Playwright run deletes the files from the last one:

```bash
DEMO=1 BEFORE_URL=http://localhost:<port> npx playwright test demo-<slug> compare-<slug>
```

The video is `test-results/**/video.webm`. If it is missing, run `npx playwright install ffmpeg` and record again. The images are `test-results/**/before-after-<n>.png`.

Open every image. The flow should be the real one, and each box should sit on the change.

## 4. Clean up

Stop the old version, run `git worktree remove --force ../before-<slug>` and delete `compare-<slug>.spec.ts`. Keep `test-results`.

Return the paths of the video, the demo's screenshots and the before and after images, and anything that did not work.
