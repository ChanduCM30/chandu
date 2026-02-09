import {test,expect} from"@playwright/test";
import { describe } from "node:test";

test.beforeEach("BeforeEach Block Executed",async({page})=>{
    console.log("Executing before each block")
})

test.afterEach("AfterEach Block Executed",async({page})=>{
    console.log("Executing after each block")
})

test("Test 1",async({page})=>{
    console.log("Starting test 1")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 1")
})

test("Test 2",async({page})=>{
    console.log("Starting test 2")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 2")
})

test("Test 3",async({page})=>{
    console.log("Starting test 3")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 3")
})

test.describe("Sanity Group",async()=>{
    
test("Test 4",async({page})=>{
    console.log("Starting test 4")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 4")
})

test("Test 5",async({page})=>{
    console.log("Starting test 5")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 5")
})

test("Test 6",async({page})=>{
    console.log("Starting test 6")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 6")
})
})

test("Test 7",async({page})=>{
    console.log("Starting test 7")
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveTitle("Swag Labs");
    console.log(await page.title());
    console.log("Ending test 7")
})