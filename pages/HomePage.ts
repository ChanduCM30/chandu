import { Page, Locator } from "@playwright/test";

export class HomePage {

    readonly page: Page;
    readonly cartItem: Locator;
    readonly items: Locator;
    readonly addToCartButtons: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItem = page.getByTestId('shopping-cart-link');
        this.items = page.locator("//div[@class='inventory_item_label']/a");
        this.addToCartButtons = page.locator("//button[.='Add to cart']");
    }


    async AddItemToCart() {
        const itemsList = await this.items.all();
        const addToCartBtnList = await this.addToCartButtons.all();
        for (let i = 0; i < itemsList.length; i++) {
            if (await itemsList[i].innerText() === 'Sauce Labs Backpack') {
                await addToCartBtnList[i].click();
                break;
            }
        }

    }

    async getCartButton(){
     await this.cartItem.click();
    }
}