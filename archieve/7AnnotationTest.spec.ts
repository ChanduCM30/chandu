import { test, expect } from "@playwright/test";

// test.skip(({browserName})=>browserName==='chromium')cle
test.describe("Practise test",async()=>{
    // test.skip(({browserName})=>browserName==='chromium')
    test("Test 1", async ({ page }) => {
console.log("Test1")
})

test.fixme("Test 2", async ({ page }) => {
console.log("Test2")
})

test("Test 3", async ({ page }) => {
console.log("Test3")
})

test("Test 4", async ({ page }) => {
    test.setTimeout(10000)
console.log("Test4")
})
})

test("Test 5", async ({ page }) => {
console.log("Test5")
})

test("Test 6", async ({ page ,browserName}) => {
test.skip(browserName==='chromium')
console.log("Test6")
})

test("Test 7", async ({ page }) => {
    test.fail(({browserName})=>browserName==='chromium')
console.log("Test7")
})