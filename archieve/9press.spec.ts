import {test,expect} from "@playwright/test";

test.skip("Test 1",async({page})=>{

    await page.goto("https://ultimateqa.com/filling-out-forms/");
    await page.locator('#et_pb_contact_name_0').fill("Suravarm");
    await page.locator('#et_pb_contact_message_0').fill("Learning the Playwright with typescript")
    // await page.waitForTimeout(2000);
    await page.goto("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_global_contenteditable");
    await page.waitForLoadState()
    await page.frameLocator("iframe[name='iframeResult']").getByText("This is a paragraph. It is").fill("I am learning Playwright Automation")
    await page.waitForTimeout(2000);
})

test("Test 2",async({page})=>{

    await page.goto("https://www.google.com//");
    await page.locator('#APjFqb').pressSequentially("laptop accessories");
    await page.waitForTimeout(2000)
     await page.locator('#APjFqb').press("ArrowDown");
     await page.locator('#APjFqb').press("ArrowDown");
     await page.locator('#APjFqb').press('Enter');
      await page.waitForTimeout(2000)

  
})