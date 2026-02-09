import { test, expect } from '@playwright/test';

import jsonData from "../testdata/testdata1.json";

// test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach("", async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill(jsonData.username);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(jsonData.password);
    await page.getByRole('button', { name: 'Login' }).click();
})

test('test 1', async ({ page, context }) => {
    // await context.clearCookies();
    await expect(page.getByRole('button', { name: 'Timesheets' })).toBeVisible();
    await expect(page.locator('#app')).toContainText('Timesheets');
    await page.getByRole('button', { name: 'Timesheets' }).click();
    await expect(page.getByLabel('Topbar Menu').getByRole('list')).toContainText('Timesheets');
});


test('test 2', async ({ page }) => {
    await page.getByRole('link', { name: 'Recruitment' }).click();
    await expect(page.getByRole('button', { name: ' Add' })).toBeVisible();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(jsonData.fname);
    await page.getByRole('textbox', { name: 'Middle Name' }).click();
    await page.getByRole('textbox', { name: 'Middle Name' }).fill(jsonData.mname);
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    await page.getByRole('textbox', { name: 'Last Name' }).fill(jsonData.lname);
    await page.getByRole('textbox', { name: 'Type here' }).first().click();
    await page.getByRole('textbox', { name: 'Type here' }).first().fill(jsonData.email);
    await expect(page.locator('form')).toContainText('Save');
    await page.getByRole('button', { name: 'Save' }).click();
    // await expect(page.locator('#app')).toContainText('Hari mari kuri');
});
