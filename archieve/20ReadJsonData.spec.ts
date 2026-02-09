import { test, expect } from '@playwright/test';

import jsonData from "../testdata/testdata1 copy.json";
import jsonData1 from "../testdata/testdata1.json";

// test.use({ storageState: { cookies: [], origins: [] } });

test.beforeEach("", async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByRole('textbox', { name: 'Username' }).fill(jsonData1.username);
    await page.getByRole('textbox', { name: 'Password' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill(jsonData1.password);
    await page.getByRole('button', { name: 'Login' }).click();
})

jsonData.forEach((data)=>{
test(`Data driven ${data.fname}`, async ({ page, }) => {
    await page.getByRole('link', { name: 'Recruitment' }).click();
    await expect(page.getByRole('button', { name: ' Add' })).toBeVisible();
    await page.getByRole('button', { name: ' Add' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).click();
    await page.getByRole('textbox', { name: 'First Name' }).fill(data.fname);
    await page.getByRole('textbox', { name: 'Middle Name' }).click();
    await page.getByRole('textbox', { name: 'Middle Name' }).fill(data.mname);
    await page.getByRole('textbox', { name: 'Last Name' }).click();
    await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lname);
    await page.getByRole('textbox', { name: 'Type here' }).first().click();
    await page.getByRole('textbox', { name: 'Type here' }).first().fill(data.email);
    await expect(page.locator('form')).toContainText('Save');
    await page.getByRole('button', { name: 'Save' }).click();
    // await expect(page.locator('#app')).toContainText('Hari mari kuri');
});
})

