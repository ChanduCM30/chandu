import { test, expect } from '@playwright/test';



test("Drag and drop", async ({ page }) => {
    await page.goto("https://demoqa.com/droppable");
    const dragele= page.getByText('Drag me', { exact: true });
    await dragele.hover();
    page.mouse.down();
    const dropele = page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable');
    await dropele.hover();
    page.mouse.up();
    await page.waitForTimeout(2000);

})

test.only("Drag and drop2", async ({ page }) => {
    await page.goto("https://demoqa.com/droppable");
    const dragele = page.getByText('Drag me', { exact: true });
    await dragele.hover();
    const dropele = page.getByRole('tabpanel', { name: 'Simple' }).locator('#droppable');
    await dragele.dragTo(dropele);
    await page.waitForTimeout(2000);

})