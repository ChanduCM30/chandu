import { test, expect } from "@playwright/test";

test("Login to the Sauce Demo", async ({ page }) => {
    await page.goto("https://demo.nopcommerce.com/login/");

    await page.getByLabel("Email:", { exact: true }).pressSequentially("testcodeautomation.com");
    await page.getByPlaceholder("Search store").pressSequentially("Mobile")
    console.log(await page.getByText("New Customer").innerText());
    console.log(await page.getByAltText("nopCommerce demo store").getAttribute("src"));
    // await page.getByAltText("nopCommerce demo store").click()
    // await page.waitForTimeout(20000);
    // console.log(await page.getByTitle("Show products in category Electronics").first().innerText())
    // await page.getByRole('button',{name:"Search"}).click();
    await page.waitForTimeout(2000);

})

test("Login to the Sauce Demo1", async ({ page }) => {
    await page.goto("https://www.saucedemo.com/inventory.html/");

   await page.getByTestId("username").pressSequentially("standard_user");


    await page.waitForTimeout(2000);

})