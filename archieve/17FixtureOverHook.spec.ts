import { test, expect } from "../fixtures/HooksFixture";

test("Adding and Verifying the Item into the cart", async ({ page,loginlogoutFixture }) => {
    const itemsList = await page.locator("//div[@class='inventory_item_label']/a").all();
    const addToCartBtnList = await page.locator("//button[.='Add to cart']").all();
    for (let i = 0; i < itemsList.length; i++) {
        if (await itemsList[i].innerText() === 'Sauce Labs Backpack') {
            await addToCartBtnList[i].click();
            break;
        }
    }
    expect(await page.getByTestId('shopping-cart-link').innerText()).toBe("1")
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('item-4-title-link')).toBeVisible();
    //Removing item from cart
    await page.getByTestId('remove-sauce-labs-backpack').click();
})


test("Verifying the product", async ({ page,loginlogoutFixture }) => {
    await expect(page.getByTestId('shopping-cart-link')).toBeVisible();
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByTestId('item-4-title-link')).not.toBeVisible();
})