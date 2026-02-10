import { Page, Locator } from '@playwright/test';

export class InventoryPage {
    readonly page: Page;
    readonly cartBadge: Locator;
    readonly cartLink: Locator;
    readonly menuButton: Locator;
    readonly logoutLink: Locator;


    constructor(page: Page) {
        this.page = page;
        this.cartBadge = page.locator('.shopping_cart_badge');
        this.cartLink = page.locator('.shopping_cart_link');
        this.menuButton = page.locator('#react-burger-menu-btn');
        this.logoutLink = page.locator('#logout_sidebar_link');
    }

    async addBackpackToCart() {
        await this.page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    }

    async removeBackpack() {
        await this.page.click('[data-test="remove-sauce-labs-backpack"]');
    }

    async goToCart() {
        await this.cartLink.click();
    }

    async logout() {
        await this.menuButton.click();
        await this.logoutLink.click();
    }

}
