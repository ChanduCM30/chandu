import { test, expect } from '@playwright/test';



test("Drag and drop", async ({ page }) => {
    await page.goto("https://testpages.eviltester.com/pages/forms/html-form/");
    const textarea = page.getByText('Comments...');
    await textarea.hover();
    await textarea.press("Control+a");
    await textarea.press("Backspace");
    await textarea.pressSequentially("Hello Javascript",{delay:100});
    await textarea.press("Control+a+x");
    const fName=page.locator('input[name="username"]');
    await fName.press("Control+v");
    await fName.press("ArrowLeft")
    await fName.press("ArrowLeft")
    await fName.press("ArrowLeft")
    await fName.press("ArrowLeft")
    await fName.press("M");
    await page.keyboard.press("PageDown");
    await page.keyboard.press("PageUp");
    await page.waitForTimeout(2000);
})

