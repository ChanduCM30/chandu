import {test} from "@playwright/test"

import fs from "fs";
import {parse} from "csv-parse/sync";

 type Person={
    Id:string,
    FirstName:string,
    LastName:string
 }

const csvarray: Person[] =parse(fs.readFileSync("testdata/testdata.csv"),{
    columns:true,
    skip_empty_lines:true,
    // delimiter=";"
})

console.log(csvarray);

csvarray.forEach((data)=>{
    test(`Read data from CSV person of Id:  ${data.Id}`, async ({ page }) => {
        await page.goto("https://demoqa.com/automation-practice-form");
        await page.locator("#firstName").fill(data.FirstName);
        await page.locator("#lastName").fill(data.LastName);
    })
})







