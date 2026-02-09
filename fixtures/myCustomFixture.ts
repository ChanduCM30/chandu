import {test as baseTest} from "@playwright/test";


 type myFixture={
    fixture1:string|null;
 }

 type myWorkerFixture={
    workerFix1:string;
 }

 export const test=baseTest.extend<myFixture,myWorkerFixture>({
    fixture1:async ({},use)=>{
        const fixture1="I am fixture 1";
        console.log("Before part of fixture 1");
        await use(fixture1);
        console.log("After part of fixture 1")
    },

    workerFix1:[async ({},use)=>{
        const workerFix1="I am worker fixture 1";
        console.log("Before part of worker fixture 1");
        await use(workerFix1);
        console.log("After part of worker fixture 1")
    },{scope:'worker'}]

 })

 