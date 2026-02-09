import {test,expect} from "@playwright/test";
import apidata from "../../testdata/testDataApi.json"

test("Put call",async({request})=>{
   const putRes=await request.put("/booking/217",{
       headers: {
           Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
       },
        data:apidata.putcallBody
    })
    const resPut = await putRes.json()
    console.log(resPut)
    expect(putRes.status()).toBe(200)
    expect(putRes.statusText()).toBe("OK")
    expect(putRes.ok()).toBeTruthy();
    expect(resPut).toMatchObject(apidata.putcallBody)
    expect(resPut.additionalneeds).toEqual(apidata.putcallBody.additionalneeds)
})