import { test as baseTest, expect } from "@playwright/test";


type myHookFixture = {

    loginlogoutFixture: undefined;
}

export const test = baseTest.extend<myHookFixture>({

    loginlogoutFixture: async ({ page }, use) => {
        //Login
        const loginlogoutFixture = undefined;
        await page.goto("https://www.saucedemo.com/");
        await expect(page).toHaveTitle("Swag Labs");
        await page.getByPlaceholder("Username").pressSequentially("standard_user");
        await page.getByPlaceholder("Password").pressSequentially("secret_sauce");
        await page.getByTestId('login-button').click();

        await use(loginlogoutFixture);

        //Logout
        await page.getByRole('button', { name: 'Open Menu' }).click();
        await page.getByTestId('logout-sidebar-link').click();
    }

})

export {expect} from "@playwright/test";