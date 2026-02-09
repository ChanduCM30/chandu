import { test, expect } from "../fixtures/pomFixture";

test("varification of cart", async ({ loginPage, homePage, cartPage }) => {
  await loginPage.launchApplication();
  await loginPage.login("standard_user", "secret_sauce");

  await homePage.AddItemToCart();
  //Varifying count of added items
  console.log(await homePage.cartItem.innerText())
  expect(await homePage.cartItem.innerText()).toBe("1")
  await homePage.getCartButton();

  //Verifying item after adding to cart
  await expect(cartPage.item1).toBeVisible();
  //Removing item from cart
  await cartPage.getRemoveButton();
  await expect(cartPage.item1).not.toBeVisible();
  await cartPage.getMenuButton();
  await cartPage.getLogOutBtn();

})