import { test, expect } from "@playwright/test";

//npm i allure-playwright
//Generate Allure reports through cmd
//1. Generate results files in default allure-folder
// npx playwright test --reporter=allure-report
//For specific folder
// for powershell: $env:ALLURE_RESULTS_DIR="folderName"; npx playwright --reporter=allure-playwright
//allure generate allure-results
//allure open allure-report

test("Allure playwright Report", async ({ page }) => {
    await page.goto("https://www.google.com/")
    await expect(page).toHaveTitle("Google")
    console.log(process.env.ALLURE_RESULTS_DIR);

})

test("Allure playwright Report1", async ({ page }) => {
    await page.goto("https://www.google.com/")
    await expect(page).toHaveTitle("Google")
})

test("Allure playwright Report2", async ({ page }) => {
    await page.goto("https://www.google.com/")
    await expect(page).toHaveTitle("Google")
})