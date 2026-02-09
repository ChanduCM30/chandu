import { test, expect } from "@playwright/test";
import { request } from "node:http";

test.skip("Post request handling", async ({ request }) => {
    const postResponse = await request.post("/booking", {
        data: {
            "firstname": "Jim",
            "lastname": "Brown",
            "totalprice": 111,
            "depositpaid": true,
            "bookingdates": {
                "checkin": "2018-01-01",
                "checkout": "2019-01-01"
            },
            "additionalneeds": "Breakfast"
        }
    })
    const postRes = await postResponse.json()
    console.log(postRes);
    expect(postResponse.status()).toBe(200);
    expect(postResponse.statusText()).toBe("OK");
    expect(postResponse.ok()).toBeTruthy();
    expect(postRes.booking).toMatchObject({
        firstname: 'Jim',
        lastname: 'Brown',
        totalprice: 111,
        depositpaid: true,
        bookingdates: { checkin: '2018-01-01', checkout: '2019-01-01' },
        additionalneeds: 'Breakfast'
    })

    expect(postRes.booking.additionalneeds).toEqual("Breakfast")

});

test("API with UI validation",async({request,page})=>{
   const postRes= await request.post("https://api.demoblaze.com/addtocart",{
        data: { "id": "ec2ebb35-8497-9ada-67be-7866d0df04c4", "cookie": "user=aec57efd-632b-d007-0a3f-4a532dc17455", "prod_id": 3, "flag": false }
    })
    expect(postRes.status()).toBe(200);

    // await page.goto("https://demoblaze.com/index.html");

    // await page.locator("#cartur").click();
    // console.log(await page.locator("//tbody[@id='tbodyid']/tr[1]/td[2]").innerText())
    // await page.waitForTimeout(2000);
})

