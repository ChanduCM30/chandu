import {test,expect} from "@playwright/test";

test.only("Handling Frame",async({page})=>{
    await page.goto('https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_input_form');
    // const frame1= page.frame({name:"iframeResult"});
     const frame1=page.frameLocator("#iframeResult")
    await frame1?.locator("#fname").click();
    await frame1?.locator("#fname").fill("my name is Don")
    await page.waitForTimeout(2000);
})


test("Handling Frame2",async({page})=>{
    await page.goto('https://www.w3schools.com/html/html_iframe.asp');
    // const frame1= page.frame("iframeResult");
    const frame1=page.frame({url:"https://www.w3schools.com/html/default.asp"})
    await frame1?.getByRole('button', { name: 'Button to open search field' }).click();
    await frame1?.getByRole('textbox', { name: 'Search field' }).fill("Ashoke the great")
 
    await page.waitForTimeout(2000);
})