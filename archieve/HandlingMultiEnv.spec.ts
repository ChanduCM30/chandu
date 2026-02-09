import {test,expect} from "@playwright/test"

test("Environments",async({page})=>{
    console.log(process.env.URL)
    console.log(process.env.USERNAME1)
    console.log(process.env.PASSWORD)

    const url1=process.env.URL as string;
    const username = <string>process.env.USERNAME1;
    const password = <string>process.env.PASSWORD;
    
    // const url =<string> process.env.URL;
    await page.goto(url1)
    await page.locator("#user-name").fill(username);
    await page.locator("#password").fill(password)
    await page.locator("#login-button").click();

})