import {test,expect} from "@playwright/test";

test("Test visual",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/tables")
    // await expect(page).toHaveScreenshot();
    // await expect(page).toHaveScreenshot('VisualTesting.png')
    // await expect(page).toHaveScreenshot(['compareScreenshots/VisualTesting.png'])
    // await expect(page).toHaveScreenshot(['childFolder1','abc','visualTest.png'])
    //  await expect(page).toHaveScreenshot("FullName.png",{fullPage:true});
    // await expect(page).toHaveScreenshot("MaxDifferencePixel.png",{maxDiffPixels:800});
    // await expect(page).toHaveScreenshot("mask.png", { mask:[ page.locator("//table[@id='table1']/tbody/tr/td[4]")]});
    await expect(page).toHaveScreenshot("mask2.png", { mask: [page.locator("//table[@id='table1']/tbody/tr/td[4]"), page.locator("//h3[.='Data Tables']")] });
   
    

})