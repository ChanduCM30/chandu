import {test as baseTest} from "@playwright/test";

type myfix={
    loginData:{
        uName:string;
        pwd:string;
    };
    testData:{
        fName:string;
        mName:string
        lName:string;
        email:string
    };
}

 export const test=baseTest.extend<myfix>({
      loginData:{
        uName:"Admin",
        pwd:"admin123"
      },
      testData:{
        fName:"Sam",
        mName:"Ram",
        lName:"Sim",
        email:"Samramsim22@gmail.com"
      }

 })

 export {expect} from "@playwright/test"