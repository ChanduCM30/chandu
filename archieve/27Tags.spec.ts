import {test} from "@playwright/test";

test.describe("",{tag:['@Smoke','@Sanity','@Regression','@Api','@QA']},async()=>{

    test("Test1",{tag:['@Smoke','@Sanity']},async({page})=>{
     console.log("Test 1")
    })

    test("Test2",{tag:['@System','@Api']}, async ({ page }) => {
        console.log("Test 2")
    })

    test("Test3", { tag: ['@System', '@Api','@Manual'] }, async ({ page }) => {
        console.log("Test 3")
    })

    test("Test4", { tag: ['@UI', '@Smoke'] }, async ({ page }) => {
        console.log("Test 4")
    })
})

test("Test5", { tag: ['@Ui', '@System'] }, async ({ page }) => {
    console.log("Test 5")
})

test("Test6", { tag: ['@Sanity', '@Smoke'] }, async ({ page }) => {
    console.log("Test 6")
})

test("Test7", { tag: ['@Regression', '@Smoke'] }, async ({ page }) => {
    console.log("Test 7")
})