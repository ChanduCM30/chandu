import {test,expect} from "@playwright/test";

test("Put call",async({request})=>{
   const putRes=await request.put("/booking/217",{
       headers: {
           Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM="
       },
        data: {
            "firstname": "James kong china",
            "lastname": "Brown smile irland",
            "totalprice": 101,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast Idly"
        }
    })
    const resPut = await putRes.json()
    console.log(resPut)
    expect(putRes.status()).toBe(200)
    expect(putRes.statusText()).toBe("OK")
    expect(putRes.ok()).toBeTruthy();
    expect(resPut).toMatchObject({
        firstname: 'James kong china',
        lastname: 'Brown smile irland',
        totalprice: 101,
        depositpaid: true,
        bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
        additionalneeds: 'Breakfast Idly'
    })
    expect(resPut.additionalneeds).toEqual("Breakfast Idly")
})