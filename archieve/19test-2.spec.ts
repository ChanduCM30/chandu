import { test, expect } from '@playwright/test';

test.beforeEach('test before each', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  // await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  // await page.getByRole('textbox', { name: 'Username' }).press('Tab');
  // await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  // await page.getByRole('button', { name: 'Login' }).click();

});

test('test 2',async({page})=>{
    await expect(page.locator('#app')).toContainText('Quick Launch');
  await expect(page.getByText('Apply Leave')).toBeVisible();
  await page.getByRole('button', { name: 'Apply Leave' }).click();
  await expect(page.getByLabel('Topbar Menu').getByRole('list')).toContainText('My Leave');
})