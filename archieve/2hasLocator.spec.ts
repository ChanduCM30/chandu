import { test, expect } from "@playwright/test";

test("Login to the Sauce Demo", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");

    await page.locator(".form_group", { has: page.locator("#user-name") }).click();
    await page.locator(".form_group", { has: page.locator("#user-name") }).pressSequentially("standard_user")
    await page.locator(".form_group", { hasNot: page.locator("#user-name") }).click()
    await page.locator(".form_group", { hasNot: page.locator("#user-name") }).pressSequentially("secret_sauce")
    await page.locator("#login-button").click();
    await expect(page.locator(".app_logo")).toBeVisible();
    // await page.locator("//a", { hasText: "Sauce Labs Backpack" }).click();
    await page.locator("//a", { hasText: "Sauce Labs Backpack" }).isVisible();
    await page.locator(".inventory_item_label a",{hasNotText:/Sauce.*/}).click()
    await page.waitForTimeout(2000);

})