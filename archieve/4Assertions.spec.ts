import {test,expect} from "@playwright/test";

test("Login to the Sauce Demo",async ({page})=>{
    await page.goto("https://www.saucedemo.com/");
    await page.locator("#user-name").fill("standard_user");
    await page.locator("#password").fill("secret_sauce");
    await expect( page.locator("#login-button")).toHaveCount(1);
    await expect(page.locator("#login-button")).toBeEnabled();
    //  await expect(page.locator("#login-button")).toBeDisabled();
    await page.locator("#login-button").click();
    await expect(page.locator(".app_logo")).toBeVisible();
    await page.waitForTimeout(2000);

})