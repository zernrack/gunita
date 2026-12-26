import { test, expect, type Page } from "@playwright/test";
const url = "/preview/garden";
const camera = (page: Page) =>
  page.getByRole("region", { name: "Garden clearing" });
const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name });
async function ready(page: Page) {
  await expect(page.getByRole("main")).toHaveAttribute(
    "data-renderer",
    "pixi",
    {
      timeout: 15000,
    },
  );
  await expect(page.locator("canvas")).toHaveCount(1);
  await expect(page.locator("canvas")).toHaveAttribute("data-bloom", "resting");
}
test("WebGL survives zoom, wheel, drag from a flower, resize and recenter", async ({
  page,
}) => {
  await page.goto(url);
  await ready(page);
  const point = await button(page, /Spot 3 · Sunflower/).boundingBox();
  await page.mouse.move(point!.x + 25, point!.y + 25);
  await page.mouse.down();
  await page.mouse.move(12, 240, { steps: 5 });
  await page.mouse.up();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await button(page, "Zoom in").click();
  await expect(camera(page)).toHaveAttribute("data-zoom", "1.25");
  await page.mouse.move(180, 310);
  await page.mouse.wheel(0, -800);
  await expect(camera(page)).toHaveAttribute("data-zoom", "2");
  await button(page, "Zoom out").click();
  await expect(camera(page)).toHaveAttribute("data-zoom", "1.6");
  await page.setViewportSize({ width: 667, height: 375 });
  await expect(button(page, "Plant a flower")).toBeInViewport({ ratio: 1 });
  await button(page, "Recenter").click();
  await expect(camera(page)).toHaveAttribute("data-zoom", "1");
  await expect(page.locator("canvas")).toHaveCSS("width", "667px");
  await button(page, /Spot 3 · Sunflower/).click();
  await expect(page.getByText("Message sealed")).toBeVisible();
});
test("WebGL ghost opens once and settles at the same root", async ({
  page,
}) => {
  await page.goto(url);
  await ready(page);
  await button(page, /Spot 4 · available/).click();
  await button(page, /^Lavender/).click();
  await expect(page.locator("[data-ghost=true]")).toHaveCount(1);
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Sample");
  await button(page, "Plant in preview").click();
  const canvas = page.locator("canvas");
  await expect(canvas).toHaveAttribute("data-bloom", "opening");
  await expect(canvas).toHaveAttribute("data-bloom", "resting");
  await expect(button(page, /Spot 4 · Lavender · sealed/)).toHaveCount(1);
  await expect(page.locator("[data-ghost=true]")).toHaveCount(0);
  await expect(page.getByText(/7 flowers/)).toBeVisible();
});
test("unavailable WebGL retains the interactive fallback", async ({ page }) => {
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;
    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...args: unknown[]) {
        return type.startsWith("webgl")
          ? null
          : Reflect.apply(get, this, [type, ...args]);
      },
    });
  });
  await page.goto(url);
  await expect(button(page, /Simple view/)).toBeVisible();
  await button(page, /Spot 4 · available/).click();
  await button(page, /^Daisy/).click();
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Sample");
  await button(page, "Plant in preview").click();
  await button(page, /Spot 4 · Daisy/).click();
  await expect(page.getByText("Message sealed")).toBeVisible();
});
test("asset failure and context loss recover without losing the form", async ({
  page,
}) => {
  await page.route("**/flowers/rose.svg", (r) => r.abort());
  await page.goto(url);
  await expect(button(page, /Simple view/)).toBeVisible({ timeout: 15000 });
  await expect(button(page, /Spot 8 · Rose/).locator("svg")).toBeVisible();
  await page.unroute("**/flowers/rose.svg");
  await button(page, /Simple view/).click();
  await ready(page);
  await button(page, /Spot 4 · available/).click();
  await button(page, /^Rose/).click();
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Local sample");
  await page
    .locator("canvas")
    .evaluate((c) =>
      (c as HTMLCanvasElement)
        .getContext("webgl2")!
        .getExtension("WEBGL_lose_context")!
        .loseContext(),
    );
  await expect(page.getByRole("main")).toHaveAttribute(
    "data-renderer",
    "fallback",
  );
  await expect(page.getByLabel(/Your message/)).toHaveValue("Local sample");
  await page.keyboard.press("Escape");
  await button(page, /Simple view/).click();
  await ready(page);
});
test("ten visits release the canvas and keep the landing page clear", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.name));
  await page.goto("/");
  expect(
    await page.evaluate(() =>
      performance
        .getEntriesByType("resource")
        .some((e) =>
          /pixi|clearing\.webp|meadow\.png|blades\.svg|flowers\/(?!rose\.svg|sunflower\.svg|sampaguita\.svg)/.test(
            e.name,
          ),
        ),
    ),
  ).toBe(false);
  for (let i = 0; i < 10; i++) {
    await page
      .getByRole("link", { name: "Explore the garden" })
      .first()
      .click();
    await ready(page);
    await page.getByRole("link", { name: "Back to Dearbloom" }).click();
    await expect(page.locator("canvas")).toHaveCount(0);
  }
  expect(errors).toEqual([]);
});
test("two fingers zoom without selecting a spot and reduced motion skips bloom", async ({
  page,
  context,
}) => {
  await page.goto(url);
  await ready(page);
  const session = await context.newCDPSession(page);
  const touches = async (
    type: "touchStart" | "touchMove" | "touchEnd",
    xs: number[],
  ) =>
    session.send("Input.dispatchTouchEvent", {
      type,
      touchPoints: xs.map((x, id) => ({ x, y: 390, id })),
    });
  await touches("touchStart", [130, 230]);
  await touches("touchMove", [100, 260]);
  await touches("touchEnd", []);
  await expect
    .poll(async () => Number(await camera(page).getAttribute("data-zoom")))
    .toBeGreaterThan(1);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.getByRole("main")).toHaveAttribute("data-paused", "true");
  await button(page, "Recenter").click();
  await button(page, /Spot 4 · available/).click();
  await button(page, /^Tulip/).click();
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Sample");
  await button(page, "Plant in preview").click();
  await expect(page.getByText(/7 flowers/)).toBeVisible();
  await expect(page.locator("canvas")).toHaveAttribute("data-bloom", "resting");
});
