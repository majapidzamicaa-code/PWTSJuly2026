import { randomInt } from "node:crypto";
import { expect, test } from "@playwright/test";
import { SauceDemoCartPage } from "../pages/SauceDemoCartPage";
import { SauceDemoCheckoutPage } from "../pages/SauceDemoCheckoutPage";
import { SauceDemoInventoryPage } from "../pages/SauceDemoInventoryPage";
import { SauceDemoLoginPage } from "../pages/SauceDemoLoginPage";
import sauceDemoData from "../testdata/sauceDemo.json";

test("Complete an order for Sauce Labs Backpack", async ({ page }) => {
    const loginPage = new SauceDemoLoginPage(page);
    const inventoryPage = new SauceDemoInventoryPage(page);
    const cartPage = new SauceDemoCartPage(page);
    const checkoutPage = new SauceDemoCheckoutPage(page);

    await loginPage.launchURL(sauceDemoData.url);
    await loginPage.loginIntoApplication(sauceDemoData.username, sauceDemoData.password);

    await inventoryPage.addProductToCart(sauceDemoData.productName);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInformation(
        `Test${randomInt(100000, 1000000)}`,
        `User${randomInt(100000, 1000000)}`,
        randomInt(10000, 100000).toString()
    );
    await checkoutPage.continueToOverview();
    await checkoutPage.finishOrder();

    await expect(checkoutPage.orderConfirmation).toHaveText("Thank you for your order!");
});
