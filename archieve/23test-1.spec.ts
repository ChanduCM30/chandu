import { test, expect } from "../fixtures/TestDataFixture"



test.beforeEach("Before Each ", async ({ page,loginData }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill(loginData.uName);
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill(loginData.pwd);
  await page.getByRole('button', { name: 'Login' }).click();
})


test('Add candidate for recruitment', async ({ page,testData }) => {
  await page.getByRole('link', { name: 'Recruitment' }).click();
  await expect(page.getByRole('button', { name: ' Add' })).toBeVisible();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill(testData.fName);
  await page.getByRole('textbox', { name: 'Middle Name' }).click();
  await page.getByRole('textbox', { name: 'Middle Name' }).fill(testData.mName);
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill(testData.lName);
  await page.getByRole('textbox', { name: 'Type here' }).first().click();
  await page.getByRole('textbox', { name: 'Type here' }).first().fill(testData.email);
  await page.getByRole('button', { name: 'Save' }).click();
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/recruitment/addCandidate/117');
  await expect(page.getByRole('heading', { name: 'Application Stage' })).toBeVisible();

});