import { Locator, Page } from "@playwright/test";

export class SauceDemoLoginPage {
    private page: Page;
    private username: Locator;
    private password: Locator;
    private loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = this.page.getByRole("textbox", { name: "Username" });
        this.password = this.page.getByRole("textbox", { name: "Password" });
        this.loginButton = this.page.getByRole("button", { name: "Login" });
    }

    async launchURL(url: string) {
        await this.page.goto(url);
    }

    async loginIntoApplication(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
