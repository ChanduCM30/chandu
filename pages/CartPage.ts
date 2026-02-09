import { Page, Locator } from "@playwright/test";


export class Cart {

    readonly page: Page;
    readonly item1: Locator;
    readonly removeButton: Locator;
    readonly menu: Locator;
    readonly logoutBtn:Locator;

    constructor(page: Page) {
        this.page = page;
        this.item1 = page.getByTestId('item-4-title-link');
        this.removeButton = page.getByTestId('remove-sauce-labs-backpack');
        this.menu = page.getByRole('button', { name: 'Open Menu' })
        this.logoutBtn=page.getByTestId('logout-sidebar-link');

    }

    async getRemoveButton() {
        this.removeButton.click();
    }
    async getMenuButton() {
        await this.menu.click();
    }

        async getLogOutBtn() {
        await this.logoutBtn.click();
    }
}