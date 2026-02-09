import { test, expect, request, APIRequestContext } from "@playwright/test";


let reqContext2: APIRequestContext;
test.beforeAll("Before All", async () => {
    // test.skip();
    reqContext2 = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com",
        extraHTTPHeaders: {
            Accept: "application/json"
        }
    })
})


test.skip("API Get", async ({ request }) => {
    const response = await request.get("https://restful-booker.herokuapp.com/booking", {
        headers: {
            Accept: "application/json"
        }
    });
    console.log(await response.json())
})

test.skip("API Get2", async () => {
    const reqContext = await request.newContext({
        baseURL: "https://restful-booker.herokuapp.com",
        extraHTTPHeaders: {
            Accept: "application/json"
        }
    })
    const response = await reqContext.get("/booking")
    console.log(await response.json())
})


test.skip("API Get 3", async () => {
    const response = await reqContext2.get("/booking");
    console.log(await response.json())
})

test.skip("API Get 4", async ({ request }) => {
    const response = await request.get("/booking");
    console.log(await response.json())
})


test.skip("API Get 5", async ({ request }) => {
    const response = await request.get("/booking/195");
    console.log(await response.json())
})


test.skip("API Get 6", async ({ request }) => {
    const response = await request.get("/booking/?firstname=Josh&lastname=Allen");
    console.log(await response.json())
})

test.skip("API Get 7", async ({ request }) => {
    const response = await request.get("/booking", {
        params: {
            firstname: "John",
            lastname: "Smith"
        }
    });
    console.log(await response.json())
})

test("API Get 8", async ({ request }) => {
    const response = await request.get("/booking/241");
    console.log(await response.json())
   console.log( response.headers());
    expect(response.headers()['content-type']).toEqual('application/json; charset=utf-8')
    expect(response.headers()).toMatchObject({
        'content-type': 'application/json; charset=utf-8',
        server: 'Heroku',
        'x-powered-by': 'Express',
    });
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

test.skip("demoblaze", async ({ page, request }) => {
    const res2 = await request.get("https://api.demoblaze.com/entries");
    const res4 = await res2.json()
    console.log(res4.Items[0].title)
    await page.goto("https://demoblaze.com/");
    const UIText = await page.locator("//a[text()='Samsung galaxy s6']").innerText();
    expect(res4.Items[0].title).toEqual(UIText);
})


/*
1️⃣ APIRequestContext → Interface

In Playwright’s TypeScript definitions:
APIRequestContext is an interface (a TypeScript type), not a module and not a class.

export interface APIRequestContext {
  get(url: string, options?): Promise<APIResponse>;
  post(url: string, options?): Promise<APIResponse>;
  // ...

  2️⃣ Where does the object come from then?

Playwright creates the object for you.

You get an object that implements APIRequestContext from:

a) Test fixture
test('example', async ({ request }) => {
  // request is an APIRequestContext
});

b) request.newContext()
import { request } from '@playwright/test';

const apiContext = await request.newContext();
// apiContext implements APIRequestContext

3️⃣ What is request then?
import { request } from '@playwright/test';


request → module-level helper

Has factory methods like:

newContext()

fetch() (lower-level)

It returns objects implementing APIRequestContext.
}

👉 You work with APIRequestContext, which is the object that actually lets you send HTTP requests.
*/