import {test,expect} from"@playwright/test";

test("Verifying Title",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
})

test("Varifying Login of Sauce Labs",async({page})=>{
    test.slow(({browserName})=>browserName==='chromium');
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.getByPlaceholder("Username").pressSequentially("standard_user");
    await page.getByPlaceholder("Password").pressSequentially("secret_sauce");
    await page.getByTestId('login-button').click();
    await expect(page.locator(".app_logo")).toHaveText("Swag Labs");
})


test("Verifying the product",async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    await page.getByPlaceholder("Username").pressSequentially("standard_user");
    await page.getByPlaceholder("Password").pressSequentially("secret_sauce");
     await page.getByTestId('login-button').click();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
})