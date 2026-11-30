import { Locator, Page } from "@playwright/test";

export class SauceDemoInventoryPage {
    private page: Page;
    private cartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async addProductToCart(productName: string) {
        const productId = productName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
        await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
    }

    async openCart() {
        await this.cartLink.click();
    }
}
