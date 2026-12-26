import { test, expect, type Page } from "@playwright/test";
const url = "/preview/garden";
const camera = (page: Page) =>
  page.getByRole("region", { name: "Garden clearing" });
const button = (page: Page, name: string | RegExp) =>
  page.getByRole("button", { name });
async function ready(page: Page) {
  await expect(page.getByRole("main")).toHaveAttribute(
    "data-renderer",
    "three",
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
  await page.mouse.move(161, 401);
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
  await page.mouse.click(304, 169);
  await expect(page.getByRole("heading", { name: "Sunflower" })).toBeVisible();
  await expect(page.getByText("Message sealed")).toBeVisible();
});
test("the house and stream rows accept direct planting previews", async ({
  page,
}) => {
  await page.goto(url);
  await ready(page);
  await button(page, "Plant a flower").click();
  await button(page, /^Rose/).click();
  // Outer rings in the default 390 × 844 view.
  await page.mouse.click(97, 338);
  await expect(page.getByRole("status")).toContainText(
    "Rose · Spot 13 · Preview",
  );
  await page.mouse.click(279, 536);
  await expect(page.getByRole("status")).toContainText(
    "Rose · Spot 24 · Preview",
  );
  await button(page, "Cancel").click();
  await expect(page.getByText(/6 flowers/)).toBeVisible();
  await button(page, "List spots").click();
  await expect(button(page, /available/)).toHaveCount(18);
});
test("WebGL ghost opens once and settles at the same root", async ({
  page,
}) => {
  await page.goto(url);
  await ready(page);
  await button(page, "Plant a flower").click();
  await button(page, /^Lavender/).click();
  await page.mouse.click(130, 580);
  await expect(page.getByRole("status")).toContainText("Choose a glowing ring");
  await page.mouse.click(229, 396);
  await expect(page.getByRole("status")).toContainText("Spot 4");
  await expect(page.locator("main[data-ghost=true]")).toHaveCount(1);
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Sample");
  await button(page, "Plant in preview").click();
  const canvas = page.locator("canvas");
  await expect(canvas).toHaveAttribute("data-bloom", "opening");
  await expect(canvas).toHaveAttribute("data-keeper", "celebrate");
  await expect(canvas).toHaveAttribute("data-bloom", "resting");
  await button(page, "List spots").click();
  await expect(button(page, /Spot 4 · Lavender · sealed/)).toHaveCount(1);
  await page.keyboard.press("Escape");
  await expect(page.locator("main[data-ghost=true]")).toHaveCount(0);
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
  await button(page, "List spots").click();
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
  await page.addInitScript(() => {
    const get = HTMLCanvasElement.prototype.getContext;

    Object.defineProperty(HTMLCanvasElement.prototype, "getContext", {
      value: function (type: string, ...rest: unknown[]) {
        if (
          type === "2d" &&
          this.width === 768 &&
          this.height === 480 &&
          !document.body.dataset.retry
        ) {
          throw Error("texture unavailable");
        }
        return Reflect.apply(get, this, [type, ...rest]);
      },
    });
  });
  await page.route("**/flowers/rose.svg", (r) => r.abort());
  await page.goto(url);
  await expect(button(page, /Simple view/)).toBeVisible({ timeout: 15000 });
  await expect(button(page, /Spot 8 · Rose/).locator("svg")).toBeVisible();
  await page.unroute("**/flowers/rose.svg");
  await page.evaluate(() => (document.body.dataset.retry = "yes"));
  await button(page, /Simple view/).click();
  await ready(page);
  await button(page, "List spots").click();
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
          /three|engine\/scene|meadow\.png|blades\.svg|flowers\/(?!rose\.svg|sunflower\.svg|sampaguita\.svg)/.test(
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
  await button(page, "List spots").click();
  await button(page, /Spot 4 · available/).click();
  await button(page, /^Tulip/).click();
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Sample");
  await button(page, "Plant in preview").click();
  await expect(page.getByText(/7 flowers/)).toBeVisible();
  await expect(page.locator("canvas")).toHaveAttribute("data-bloom", "resting");
});

test("tapping the porch and editing the Keeper preserves orbit and placements", async ({
  page,
}) => {
  await page.goto(url);
  await ready(page);
  const canvas = page.locator("canvas");
  await page.mouse.click(157, 227);
  await expect(canvas).toHaveAttribute("data-focus", "house");
  await expect(page.getByText(/Fictional greeting/)).toBeVisible();
  await button(page, "Calendar").click();
  await expect(
    page.getByText(/door stays sealed.*January 1, 2027/),
  ).toBeVisible();
  await button(page, "Lantern on").click();
  await expect(button(page, "Lantern off")).toHaveAttribute(
    "aria-pressed",
    "false",
  );
  await button(page, "Wind chime").click();
  await expect(page.getByText(/little breeze/)).toBeVisible();
  await button(page, "Garden Keeper").click();
  await expect(canvas).toHaveAttribute("data-focus", "keeper");
  const name = page.getByLabel(/Keeper name/);
  await name.fill("  Tala  ");
  await button(page, "Return to porch").click();
  await expect(button(page, "Garden Keeper · Tala")).toBeVisible();
  await page.getByRole("button", { name: "Welcome note", exact: true }).click();
  await expect(page.getByText("— Tala")).toBeVisible();
  await button(page, "Garden Keeper · Tala").click();
  await name.fill("Ligaya");
  await page.getByLabel("Outfit").selectOption("Barong");
  await page.getByLabel("Glasses").selectOption("Ebony");
  await page.getByLabel("Clothing color").selectOption("Pearl");
  await page.getByLabel("Hair color").selectOption("Wheat");
  await page.getByLabel("Hairstyle").selectOption("Bun");
  await page.getByLabel("Accessory").selectOption("Blossom");
  await page.getByLabel("Show Keeper").uncheck();
  await expect(canvas).toHaveAttribute("data-keeper", "hidden");
  await page.keyboard.press("Escape");
  await expect(canvas).toHaveAttribute("data-focus", "garden");
  await button(page, "Zoom in").click();
  await button(page, "Rotate garden").click();
  const yaw = await camera(page).getAttribute("data-yaw");
  await button(page, "Visit bahay kubo").focus();
  await page.keyboard.press("Enter");
  await expect(canvas).toHaveAttribute("data-focus", "house");
  await button(page, "Garden Keeper").click();
  await expect(name).toHaveValue("Ligaya");
  await expect(page.getByLabel("Outfit")).toHaveValue("Barong");
  await expect(page.getByLabel("Glasses")).toHaveValue("Ebony");
  await expect(page.getByLabel("Hairstyle")).toHaveValue("Bun");
  await page.getByLabel("Show Keeper").check();
  await button(page, "Back to garden").click();
  await expect(canvas).toHaveAttribute("data-focus", "garden");
  await expect(camera(page)).toHaveAttribute("data-zoom", "1.25");
  await expect(camera(page)).toHaveAttribute("data-yaw", yaw!);
  await button(page, "Reset preview").click();
  await button(page, "Restore sample garden").click();
  await button(page, "Visit bahay kubo").click();
  await button(page, "Garden Keeper").click();
  await expect(name).toHaveValue("");
  await expect(page.getByLabel("Outfit")).toHaveValue("Overalls");
  await expect(page.getByLabel("Glasses")).toHaveValue("None");
  await button(page, "Back to garden").click();
  await expect(page.getByText(/6 flowers total/)).toBeVisible();
});
test.describe("Touch exploration", () => {
  test.use({ hasTouch: true });
  test("Keeper touch target, camera drag and planting taps stay separate with reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(url);
    await ready(page);
    await page.mouse.move(157, 227);
    await page.mouse.down();
    await page.mouse.move(210, 245);
    await page.mouse.up();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await button(page, "Recenter garden").click();
    await page.touchscreen.tap(194, 300);
    await expect(page.locator("canvas")).toHaveAttribute(
      "data-focus",
      "keeper",
    );
    await button(page, "Back to garden").click();
    await button(page, "Plant a flower").click();
    await button(page, /^Daisy/).click();
    await page.mouse.click(157, 227);
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(page.locator("canvas")).toHaveAttribute("data-keeper", "idle");
  });
});
test("porch information and presets are keyboard accessible in the simple view", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "WebGL2RenderingContext", {
      value: undefined,
    }),
  );
  await page.goto(url);
  await expect(page.locator("main")).toHaveAttribute(
    "data-renderer",
    "fallback",
  );
  await button(page, "Visit bahay kubo").press("Enter");
  await expect(page.getByText(/Fictional greeting/)).toBeVisible();
  await button(page, "Calendar").press("Enter");
  await expect(page.getByText(/door stays sealed/)).toBeVisible();
  await button(page, "Garden Keeper").press("Enter");
  await page.getByLabel(/Keeper name/).fill("Bituin");
  await button(page, "Return to porch").press("Enter");
  await button(page, "Garden Keeper · Bituin").press("Enter");
  await page.getByLabel(/Keeper name/).fill("   ");
  await button(page, "Return to porch").press("Enter");
  await page
    .getByRole("button", { name: "Garden Keeper", exact: true })
    .press("Enter");
  await page.getByLabel("Show Keeper").press("Space");
  await expect(page.getByLabel("Show Keeper")).not.toBeChecked();
  await page.keyboard.press("Escape");
  await expect(button(page, "Visit bahay kubo")).toBeFocused();
  await expect(button(page, "Plant a flower")).toBeVisible();
});

test("welcome edits stay local, follow the Keeper name and restore the default", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(url);
  await ready(page);
  const edit = button(page, "Edit welcome note");
  const input = page.getByLabel(/Public greeting/);
  const apply = button(page, "Apply to preview");
  const requests: string[] = [];
  page.on("request", (req) => {
    if ((req.url() + (req.postData() ?? "")).includes("TuloySample"))
      requests.push(req.method());
  });
  await button(page, "Visit bahay kubo").click();
  await edit.click();
  await input.fill("x".repeat(301));
  await expect(input).toHaveValue("x".repeat(300));
  await expect(page.getByText("300 / 300")).toBeVisible();
  await input.fill("TuloySample <b>hello</b>");
  await apply.click();
  const greeting = page.getByText("TuloySample <b>hello</b>", { exact: true });
  await expect(greeting).toBeVisible();
  await button(page, "Garden Keeper").click();
  await page.getByLabel(/Keeper name/).fill("Tala");
  await button(page, "Return to porch").click();
  await expect(page.getByText("— Tala")).toBeVisible();
  await button(page, "Calendar").click();
  await expect(greeting).toHaveCount(0);
  await page.getByRole("button", { name: "Welcome note", exact: true }).click();
  await edit.click();
  await button(page, "Use default").click();
  await button(page, "Cancel").click();
  await button(page, "Back to garden").click();
  await button(page, "Visit bahay kubo").click();
  await expect(greeting).toBeVisible();
  await edit.click();
  await input.fill("   ");
  await apply.click();
  await expect(page.getByText(/Fictional greeting/)).toBeVisible();
  expect(requests).toEqual([]);
});
