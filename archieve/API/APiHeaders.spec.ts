import { test, expect } from "@playwright/test";



test("API Get 8", async ({ request }) => {
    const response = await request.get("/booking/184");
    console.log(await response.json())
    console.log(response.headers());
     const responseHeader= response.headers();
    expect(responseHeader.server).toEqual("Heroku")
    expect(responseHeader['x-powered-by']).toEqual("Express")
    expect(response.headers()['content-type']).toEqual('application/json; charset=utf-8')
    expect(response.headers()).toMatchObject({
        'content-type': 'application/json; charset=utf-8',
        server: 'Heroku',
        'x-powered-by': 'Express',
    });
    console.log("********************************")
   const arrHeaders= response.headersArray();
   console.log(arrHeaders);

   expect(arrHeaders.length).toBe(10)

   arrHeaders.forEach((header)=>{
     console.log(header.name+"   :    "+header.value)
   })
    // expect(response.status()).toBe(200);
    // console.log(response.statusText())
    // expect(response.statusText()).toBe("OK");
    // expect(response.ok()).toBeTruthy();
    // expect(await response.json()).toMatchObject({
    //     firstname: 'Josh',
    //     lastname: 'Allen',
    //     totalprice: 111,
    //     depositpaid: true,
    //     bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
    //     additionalneeds: 'super bowls'
    // })
    // const res=await response.json();
    // expect(res.firstname).toEqual("Josh")


})