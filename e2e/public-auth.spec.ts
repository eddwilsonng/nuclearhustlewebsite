import { test, expect } from "@playwright/test";

for (const role of ["job-seeker", "employer"]) {
  test(`Registration preserves the destination and gates both methods for ${role}`, async ({
    page,
  }) => {
    const main = page.getByRole("main");
    const target = "/jobs?state=IL";
    const query = "?redirect=" + encodeURIComponent(target);
    await page.goto("/login" + query);
    await expect(
      main.getByRole("button", { name: "Sign in with Google" }),
    ).toBeEnabled();
    await main.getByText("Create a free account").click();
    await main.locator(`a[href^="/signup/${role}"]`).click();
    await expect(page).toHaveURL("/signup/" + role + query);
    await expect(main.locator('[name="role"]')).toHaveValue(
      role.replace("-", "_"),
    );
    const buttons = main.locator('button[type="submit"]');
    await expect(buttons).toHaveCount(2);
    for (const button of await buttons.all())
      await expect(button).toBeDisabled();
    await main.getByRole("checkbox").check();
    for (const button of await buttons.all()) {
      await expect(button).toBeEnabled();
      const form = button.locator("..");
      await expect(form.locator('[name="acceptedTerms"]')).toHaveValue("on");
      await expect(form.locator('[name="redirect"]')).toHaveValue(target);
    }
    await expect(main.locator('a[href^="/login"]')).toHaveAttribute(
      "href",
      "/login" + query,
    );
  });
}

test("Password visibility and recovery links", async ({ page }) => {
  await page.goto("/login?error=Try%20again");
  const main = page.getByRole("main");
  await expect(main.getByRole("alert")).toHaveText("Try again");
  await main.getByRole("button", { name: "Show password" }).click();
  await expect(main.locator("#password")).toHaveAttribute("type", "text");
  await main.getByRole("button", { name: "Hide password" }).click();
  await expect(main.locator("#password")).toHaveAttribute("type", "password");
  await main.getByText("Forgot password?").click();
  await expect(
    main.getByRole("button", { name: "Send reset link" }),
  ).toBeVisible();
  await page.goto("/reset-password");
  await main.getByText("Request a new link").click();
  await expect(page).toHaveURL("/forgot-password");
});
