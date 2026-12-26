import { type Browser, type Locator, type Page, test } from "@playwright/test";

// Saves one image per changed screen: before on the left, after on the right,
// with a box around what changed. Not a real test, so never commit it.
// BEFORE_URL is the base branch, running on its own port.
const beforeUrl = process.env.BEFORE_URL;
const size = { width: 1024, height: 768 };

// Each side opens its version of the screen and returns the part that changed.
// Return nothing on the before side when that part did not exist yet.
type Side = (page: Page) => Promise<Locator | undefined>;

const screens: { name: string; before: Side; after: Side }[] = [
	{
		name: "<what changed on this screen>",
		before: async (page) => {
			await page.goto("/");
			return undefined;
		},
		after: async (page) => {
			await page.goto("/");
			return page.getByRole("heading").first();
		},
	},
];

for (const [index, screen] of screens.entries()) {
	test(`before and after: ${screen.name}`, async ({ browser, baseURL }, testInfo) => {
		test.skip(!beforeUrl, "Set BEFORE_URL to the base branch's address");

		const before = await capture(browser, beforeUrl, screen.before);
		const after = await capture(browser, baseURL, screen.after);

		const width = size.width * 2 + 72;
		const context = await browser.newContext({ viewport: { width, height: size.height } });
		const page = await context.newPage();
		await page.setContent(`<!doctype html>
			<style>
				body { margin: 0; padding: 24px; display: flex; gap: 24px; background: #fff; font: 600 32px system-ui; }
				p { margin: 0 0 16px; }
				.shot { position: relative; width: ${size.width}px; height: ${size.height}px; overflow: hidden; outline: 1px solid #d0d7de; }
				.box { position: absolute; box-sizing: border-box; border: 5px solid; border-radius: 8px; }
			</style>
			${side("Before", "#cf222e", before)}
			${side("After", "#1a7f37", after)}
		`);
		await page.screenshot({
			path: testInfo.outputPath(`before-after-${index + 1}.png`),
			fullPage: true,
		});
	});
}

type Capture = Awaited<ReturnType<typeof capture>>;

async function capture(browser: Browser, baseURL: string | undefined, open: Side) {
	const context = await browser.newContext({ baseURL, viewport: size, deviceScaleFactor: 1 });
	const page = await context.newPage();
	const change = await open(page);
	await change?.scrollIntoViewIfNeeded();
	const box = await change?.boundingBox();
	const image = await page.screenshot({ animations: "disabled" });
	return { box, image: image.toString("base64") };
}

function side(label: string, colour: string, { box, image }: Capture) {
	const gap = 8;
	const highlight = box
		? `<div class="box" style="border-color: ${colour}; left: ${box.x - gap}px; top: ${box.y - gap}px; width: ${box.width + gap * 2}px; height: ${box.height + gap * 2}px"></div>`
		: "";
	return `<div>
		<p style="color: ${colour}">${label}</p>
		<div class="shot"><img src="data:image/png;base64,${image}">${highlight}</div>
	</div>`;
}
