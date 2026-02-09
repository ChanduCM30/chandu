import {test,expect} from "@playwright/test"

test("Delete api",async({request})=>{
 const response=   await request.delete("/booking/2501",{
    headers:{
        Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
    }
})

expect(response.status()).toBe(405)
expect(response.statusText()).toBe("Created");
 const resText=await response.text();
 expect(resText).toEqual("Created")

console.log(await response.text())

const getRes=await request.get("/booking/2501");
console.log(getRes.status())
expect(getRes.status()).toBe(405);
})