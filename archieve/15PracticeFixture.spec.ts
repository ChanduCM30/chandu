import {test} from "../fixtures/myCustomFixture";
import {expect} from "@playwright/test";


test("Test 1",async({fixture1,workerFix1})=>{
  console.log(fixture1)
  console.log(workerFix1)
})

test("Test 2",async({fixture1,workerFix1})=>{
  console.log(fixture1)
//   console.log(workerFix1)
})