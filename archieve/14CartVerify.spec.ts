import {test,expect} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import {HomePage} from "../pages/HomePage";
import { Cart } from "../pages/CartPage";

test("varification of cart",async({page})=>{
   const loginPage = new LoginPage(page);
   const homePage=new HomePage(page);
   const cart=new Cart(page);

   await loginPage.launchApplication();
   await loginPage.login("standard_user","secret_sauce");
   await homePage.AddItemToCart();
     //Varifying count of added items
     console.log(await homePage.cartItem.innerText())

   expect(await homePage.cartItem.innerText()).toBe("1")
   await homePage.getCartButton();
   //Verifying item after adding to cart
   await expect( cart.item1).toBeVisible();
   //Removing item from cart
   await cart.getRemoveButton();
   await expect( cart.item1).not.toBeVisible();
   await cart.getMenuButton();
   await cart.getLogOutBtn();

 

    
})