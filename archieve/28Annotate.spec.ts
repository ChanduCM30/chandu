import {test,expect} from "@playwright/test"

test("Test1",{tag:['@Smoke','@Sanity',],
    annotation:{
        type:"Jira user story",
        description:"This is the user story of title validation of ticket TY-232"
    }
},async({page})=>{
    await page.goto("https://www.google.com/");
    await expect(page).toHaveTitle("Google");
})