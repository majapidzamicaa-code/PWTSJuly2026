import { Locator, Page } from "@playwright/test";

export class SauceDemoCheckoutPage {
    private firstName: Locator;
    private lastName: Locator;
    private postalCode: Locator;
    private continueButton: Locator;
    private finishButton: Locator;
    orderConfirmation: Locator;

    constructor(page: Page) {
        this.firstName = page.getByRole("textbox", { name: "First Name" });
        this.lastName = page.getByRole("textbox", { name: "Last Name" });
        this.postalCode = page.getByRole("textbox", { name: "Zip/Postal Code" });
        this.continueButton = page.getByRole("button", { name: "Continue" });
        this.finishButton = page.getByRole("button", { name: "Finish" });
        this.orderConfirmation = page.locator(".complete-header");
    }

    async fillCustomerInformation(firstName: string, lastName: string, postalCode: string) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
    }

    async continueToOverview() {
        await this.continueButton.click();
    }

    async finishOrder() {
        await this.finishButton.click();
    }
}
