import { test, expect } from "@playwright/test";

test.only("Handling New Window", async ({ context }) => {
    const page = await context.newPage()
    await page.goto('https://demoqa.com/browser-windows');
    const PagePromise = context.waitForEvent('page')
    await page.locator("#tabButton").click();
    const newpage = await PagePromise;
    await newpage.waitForLoadState();
    console.log(await newpage.locator("#sampleHeading").innerText())
    await page.waitForTimeout(2000);
})