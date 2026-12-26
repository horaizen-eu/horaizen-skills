import { expect, test } from "@playwright/test";

// Runs as a normal test. With DEMO=1 it also records a slowed-down video
// that labels each step.
const recording = !!process.env.DEMO;
const size = { width: 1280, height: 720 };

test.use({
	viewport: size,
	video: recording
		? {
				mode: "on",
				size,
				show: { actions: {}, test: { level: "step", position: "bottom" } },
			}
		: "off",
	launchOptions: { slowMo: recording ? 500 : 0 },
});

test("<the demo, in one sentence>", async ({ page }, testInfo) => {
	const step = (title: string, body: () => Promise<void>) =>
		test.step(title, async () => {
			await body();
			if (!recording) return;
			const file = `${title.replace(/\W+/g, "-").toLowerCase()}.png`;
			await page.screenshot({ path: testInfo.outputPath(file) });
			await page.waitForTimeout(1000);
		});

	// One step per click-through moment in the plan's demo.
	await step("Open the page", async () => {
		await page.goto("/");
		await expect(page.getByRole("heading").first()).toBeVisible();
	});
});
