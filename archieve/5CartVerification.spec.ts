import { test, expect } from "@playwright/test";

test.beforeEach("Before each", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.getByPlaceholder("Username").pressSequentially("standard_user");
    await page.getByPlaceholder("Password").pressSequentially("secret_sauce");
     await page.getByTestId('login-button').click();
})

test("Varify adding the products and also removing the products", async ({ page }) => {
    await expect(page.locator(".app_logo")).toHaveText("Swag Labs");
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await page.getByText("Sauce Labs Backpack").click()
    await page.getByTestId('add-to-cart').click()
    await page.getByTestId('shopping-cart-link').click()
    await page.getByTestId('remove-sauce-labs-backpack').click();
    await expect(page.getByText("Sauce Labs Backpack")).not.toBeVisible();
})


test("Verifying the product after remove", async ({ page }) => {
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
    await page.getByTestId('shopping-cart-link').click()
    await expect(page.getByText("Sauce Labs Backpack")).not.toBeVisible();
})