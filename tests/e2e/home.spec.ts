import { expect, test, type Page } from "@playwright/test";
const preview = "/preview/garden";
function button(page: Page, name: string | RegExp) {
  return page.getByRole("button", { name, exact: typeof name === "string" });
}
async function fits(page: Page) {
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  // A route transition can briefly expose controls before the new styles apply.
  await expect
    .poll(() =>
      page.locator("button:visible,a:visible").evaluateAll((controls) =>
        controls.flatMap((el) => {
          const { width, height } = el.getBoundingClientRect();
          return width < 44 || height < 44
            ? [
                {
                  label: el.getAttribute("aria-label") ?? el.textContent,
                  width,
                  height,
                },
              ]
            : [];
        }),
      ),
    )
    .toEqual([]);
}
for (const [width, height] of [
  [320, 568],
  [375, 812],
  [390, 844],
  [768, 1024],
  [1440, 900],
]) {
  test(`landing and garden fit ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await expect(page).toHaveTitle("Dearbloom");
    await expect(page.getByText("Dearbloom", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "How Dearbloom works" }),
    ).toBeVisible();
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute(
      "content",
      "Dearbloom",
    );
    await expect(
      page.getByRole("heading", { name: "Let your words bloom." }),
    ).toBeVisible();
    await expect(page.getByRole("main")).toHaveCSS("display", "flex");
    await fits(page);
    await expect(page.locator("h1")).toHaveCSS("font-family", /Pixelify Sans/);
    await expect(page.locator("section").first()).toHaveCSS(
      "background-image",
      width < height ? /valley-tall.png/ : /valley.png/,
    );
    await expect(page.locator("canvas")).toHaveCount(0);
    for (const cta of await page
      .getByRole("link", { name: "Explore the garden" })
      .all())
      expect(
        await cta.evaluate((el) => el.getBoundingClientRect().height),
      ).toBeLessThan(80);
    await page
      .getByRole("link", { name: "Explore the garden" })
      .first()
      .click();
    await expect(page).toHaveURL(/preview\/garden$/);
    await expect(page).toHaveTitle("Garden preview | Dearbloom");
    await expect(page.getByText(/6 flowers/)).toBeVisible();
    await fits(page);
    await expect(button(page, "Plant a flower")).toBeInViewport({ ratio: 1 });
    await button(page, "Plant a flower").click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("b")).toHaveText([
      "Rose",
      "Sunflower",
      "Tulip",
      "Sampaguita",
      "Lavender",
      "Daisy",
    ]);
    expect(
      await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    await fits(page);
    await button(page, /^Sampaguita/).click();
    await button(page, "List spots").click();
    await button(page, /Spot 4 · available/).click();
    await expect(button(page, "Write a note")).toBeInViewport({ ratio: 1 });
    await button(page, "Write a note").click();
    await expect(page.getByLabel(/Your message/)).toBeVisible();
    await fits(page);
  });
}
test("signed demo blooms exactly once and discards the draft", async ({
  page,
  context,
}) => {
  const text = "Fictional-note-4317",
    name = "Test-signer-489";
  const leaks: string[] = [];
  const check = (s: string) => {
    if (s.includes(text) || s.includes(name)) leaks.push("private value");
  };
  page.on("request", (r) => {
    check(r.url());
    check(r.postData() ?? "");
    if (r.method() !== "GET" && r.method() !== "HEAD") leaks.push("write");
  });
  page.on("console", (m) => check(m.text()));
  page.on("websocket", (ws) =>
    ws.on("framesent", (event) => check(String(event.payload))),
  );
  await page.goto(preview);
  await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
  const before = await context.storageState({ indexedDB: true });
  await button(page, "Plant a flower").click();
  await button(page, /^Rose/).click();
  await button(page, "List spots").click();
  await button(page, /Spot 3 · Sunflower/).click();
  await expect(page.getByText(/spot is taken/)).toBeVisible();
  await button(page, "Back to garden").click();
  await button(page, "List spots").click();
  await button(page, /Spot 4 · available/).click();
  await expect(page.getByRole("status")).toContainText("Rose · Spot 4");
  await button(page, "Write a note").click();
  await button(page, "Plant in preview").click();
  await expect(
    page.getByRole("alert").filter({ hasText: "Write a few" }),
  ).toBeVisible();
  await page.getByLabel(/Your message/).fill(text);
  await page.getByLabel(/Sign my note/).check();
  await button(page, "Plant in preview").click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await page.getByLabel("Your name").fill(name);
  await button(page, "Plant in preview").click();
  await expect(page.getByText(/7 flowers/)).toBeVisible();
  await button(page, "List spots").click();
  const rose = button(page, /Spot 4 · Rose · sealed/);
  await expect(rose).toBeVisible();
  await expect(page.locator("canvas")).toHaveAttribute("data-bloom", "resting");
  await rose.click();
  await expect(page.getByText("Message sealed")).toBeVisible();
  check(await page.content());
  await page.keyboard.press("Escape");
  await button(page, "List spots").click();
  await button(page, /Spot 2 · available/).click();
  await button(page, /^Daisy/).click();
  await button(page, "Write a note").click();
  await expect(page.getByLabel(/Your message/)).toHaveValue("");
  await page.keyboard.press("Escape");
  expect(await context.storageState({ indexedDB: true })).toEqual(before);
  check(await page.evaluate(() => JSON.stringify(sessionStorage)));
  expect(leaks).toEqual([]);
  await button(page, "Reset preview").click();
  await button(page, "Restore sample garden").click();
  await expect(page.getByText(/6 flowers/)).toBeVisible();
  await button(page, "List spots").click();
  await expect(button(page, /Spot 4 · available/)).toBeVisible();
});
test("keyboard can plant anonymously without motion or scene artwork", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() =>
    Object.defineProperty(window, "WebGL2RenderingContext", {
      value: undefined,
    }),
  );
  await page.route("**/meadow.png", (route) => route.abort());
  await page.goto(preview);
  await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
  const start = button(page, "Plant a flower");
  await start.focus();
  await page.keyboard.press("Enter");
  await expect(button(page, /^Rose/)).toBeFocused();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await expect(start.or(button(page, "Change flower"))).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(button(page, "List spots")).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(
    page
      .getByRole("dialog")
      .getByRole("button", { name: "Spot 2 · available", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(button(page, "Write a note")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByLabel(/Your message/)).toBeFocused();
  await page.keyboard.type("A fictional note");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await page.keyboard.press("Enter");
  await button(page, "List spots").click();
  await expect(button(page, /Spot 2 · Sunflower · sealed/)).toBeVisible();
  await page.keyboard.press("Escape");
  expect(
    await page.evaluate(
      () =>
        document.getAnimations().filter((a) => a.playState === "running")
          .length,
    ),
  ).toBe(0);
  await page.reload();
  await expect(page.getByText(/6 flowers/)).toBeVisible();
});
test("bounded drag, recenter and pause", async ({ page }) => {
  await page.goto(preview);
  await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
  const camera = page.getByRole("region", { name: "Garden clearing" });
  const offset = async () => Number(await camera.getAttribute("data-yaw"));
  await expect.poll(offset).toBeGreaterThan(0);
  const origin = await offset();
  await page.mouse.move(260, 260);
  await page.mouse.down();
  await page.mouse.move(10, 260, { steps: 6 });
  await page.mouse.up();
  expect(await offset()).toBeGreaterThan(origin);
  expect(await offset()).toBeLessThanOrEqual(0.86);
  await camera.focus();
  await page.keyboard.press("ArrowRight");
  expect(await offset()).toBeLessThan(0.86);
  await button(page, "Recenter garden").click();
  await expect.poll(offset).toBe(origin);
  await button(page, "Pause motion").click();
  await expect(button(page, "Resume motion")).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(
        () =>
          document.getAnimations().filter((a) => a.playState === "running")
            .length,
      ),
    )
    .toBe(0);
});

test("all species can fill the remaining spots and the demo stays bounded", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(preview);
  await expect(page.getByRole("main")).toHaveAttribute("aria-busy", "false");
  const options = [
    "Rose",
    "Sunflower",
    "Tulip",
    "Sampaguita",
    "Lavender",
    "Daisy",
  ];
  test.setTimeout(60000);
  for (let i = 0; i < 18; i++) {
    const name = options[i % options.length];
    await button(page, "Plant a flower").click();
    await page.getByRole("dialog").getByText(name, { exact: true }).click();
    await button(page, "List spots").click();
    await page
      .getByRole("dialog")
      .getByRole("button", { name: /available/ })
      .first()
      .click();
    await button(page, "Write a note").click();
    await page.getByLabel(/Your message/).fill("Fictional note");
    await button(page, "Plant in preview").click();
    await expect(page.getByText(new RegExp(`^${7 + i} flowers`))).toBeVisible();
  }
  await button(page, "List spots").click();
  await expect(button(page, /available/)).toHaveCount(0);
  await expect(button(page, /^Spot .*sealed/)).toHaveCount(24);
  await page.keyboard.press("Escape");
  await button(page, "Next area").click();
  await expect(button(page, /Change garden area · Palm bend/)).toBeVisible();
  await expect(page.getByText("24 flowers total · 0 here")).toBeVisible();
  await expect(button(page, "Plant a flower")).toBeVisible();
});

test("switching clearings keeps distinct flowers and reset restores the whole preview", async ({
  page,
}) => {
  await page.goto(preview);
  await button(page, "Plant a flower").click();
  await button(page, /^Rose/).click();
  await button(page, /Change garden area/).click();
  await expect(page.getByText(/194 open spots/)).toBeVisible();
  await button(page, /Palm bend/).click();
  await button(page, "List spots").click();
  await expect(button(page, /available/)).toHaveCount(22);
  await button(page, /Spot 1 · available/).click();
  await button(page, "Write a note").click();
  await page.getByLabel(/Your message/).fill("Local preview");
  await button(page, "Plant in preview").click();
  await expect(page.getByText(/7 flowers/)).toBeVisible();
  await button(page, /Change garden area/).click();
  await expect(button(page, /Palm bend/)).toContainText("21 open");
  await button(page, /Home meadow/).click();
  await button(page, "List spots").click();
  await expect(button(page, /Spot 1 · Lavender/)).toBeVisible();
  await page.keyboard.press("Escape");
  await button(page, /Change garden area/).click();
  await button(page, /Palm bend/).click();
  await button(page, "List spots").click();
  await expect(button(page, /Spot 1 · Rose/)).toBeVisible();
  await page.keyboard.press("Escape");
  await button(page, "Reset preview").click();
  await button(page, "Restore sample garden").click();
  await expect(button(page, /Change garden area · Home meadow/)).toBeVisible();
  await button(page, /Change garden area/).click();
  await expect(button(page, /Palm bend/)).toContainText("22 open");
});
