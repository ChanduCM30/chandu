import { test as baseTest } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { Cart } from "../pages/CartPage";

/*
In Playwright, a fixture is a reusable setup/teardown mechanism that prepares things your tests need before they run 
and cleans them up after.
Instead of writing setup code in every test (browser, page, login, data, etc.), you define it once as a fixture 
and reuse it everywhere.
*/

type pomFixture = {
    loginPage: LoginPage;
    homePage: HomePage;
    cartPage: Cart;
}
export const test = baseTest.extend<pomFixture>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    cartPage: async ({ page }, use) => {
        await use(new Cart(page));
    }

})

export { expect } from "@playwright/test";