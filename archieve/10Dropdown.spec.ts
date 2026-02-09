import { test, expect } from "@playwright/test";


test.skip("Handling Dropdown", async ({ page }) => {

    await page.goto("https://artoftesting.com/samplesiteforselenium")
    const dropdown = page.locator("#testingDropdown");
    await dropdown.hover();
    await dropdown.selectOption({ index: 2 })
    await page.waitForTimeout(2000);
    await dropdown.selectOption("Automation Testing");
    await page.waitForTimeout(2000);
    await dropdown.selectOption({ value: 'Performance' })
    await page.waitForTimeout(2000);
    await dropdown.selectOption({ label: 'Database Testing' })
    await page.waitForTimeout(2000);


})

test("",async({page})=>{
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml_option_label");

     const dropdownSelect= page.frameLocator("iframe[name='iframeResult']").locator("#cars");
     dropdownSelect.selectOption({label:"Audi"})
      await page.waitForTimeout(2000);
})

test.only("multi select dropdown",async({page})=>{
    await page.goto("https://demoqa.com/select-menu");

     const dropdown1= page.locator("#cars");
     await dropdown1.hover();
     dropdown1.selectOption(['Audi','Opel','Saab'])
      await page.waitForTimeout(2000);
})