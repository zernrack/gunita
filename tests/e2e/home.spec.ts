import { expect, test } from "@playwright/test";

test("homepage renders with Tailwind at mobile width", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Gunita");
  await expect(page.getByRole("heading", { name: "Gunita" })).toBeVisible();
  await expect(page.getByText("Let your words bloom.")).toBeVisible();
  await expect(page.getByRole("main")).toHaveCSS("display", "flex");
});
