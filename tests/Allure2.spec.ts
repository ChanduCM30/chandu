import {test,expect} from "@playwright/test";

test("Allure playwright Report4",async({page})=>{
    await page.goto("https://www.google.com/")
   await  expect (page).toHaveTitle("Google")
})

test("Allure playwright Report5", async ({ page }) => {
    await page.goto("https://www.google.com/")
    await expect(page).toHaveTitle("Google")
})

test("Allure playwright Report6", async ({ page }) => {
    await page.goto("https://www.google.com/")
    await expect(page).toHaveTitle("Google")
})