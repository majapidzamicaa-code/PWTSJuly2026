# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SauceDemoCheckoutTest.spec.ts >> Complete an order for Sauce Labs Backpack
- Location: tests/SauceDemoCheckoutTest.spec.ts:9:5

# Error details

```
TimeoutError: page.goto: Timeout 60000ms exceeded.
Call log:
  - navigating to "https://www.saucedemo.com/", waiting until "commit"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]: Swag Labs
  - main [ref=e5]:
    - form "Login" [ref=e9]:
      - textbox "Username" [ref=e11]
      - textbox "Password" [ref=e13]
      - button "Login" [ref=e15] [cursor=pointer]
    - generic [ref=e17]:
      - generic [ref=e18]:
        - heading "Accepted usernames are:" [level=4] [ref=e19]
        - text: standard_userlocked_out_userproblem_userperformance_glitch_usererror_uservisual_user
      - generic [ref=e20]:
        - heading "Password for all users:" [level=4] [ref=e21]
        - text: secret_sauce
```

# Test source

```ts
  1  | import { Locator, Page } from "@playwright/test";
  2  | 
  3  | export class SauceDemoLoginPage {
  4  |     private page: Page;
  5  |     private username: Locator;
  6  |     private password: Locator;
  7  |     private loginButton: Locator;
  8  | 
  9  |     constructor(page: Page) {
  10 |         this.page = page;
  11 |         this.username = this.page.getByRole("textbox", { name: "Username" });
  12 |         this.password = this.page.getByRole("textbox", { name: "Password" });
  13 |         this.loginButton = this.page.getByRole("button", { name: "Login" });
  14 |     }
  15 | 
  16 |     async launchURL(url: string) {
> 17 |         await this.page.goto(url, { waitUntil: "commit" });
     |                         ^ TimeoutError: page.goto: Timeout 60000ms exceeded.
  18 |     }
  19 | 
  20 |     async loginIntoApplication(username: string, password: string) {
  21 |         await this.username.fill(username);
  22 |         await this.password.fill(password);
  23 |         await this.loginButton.click();
  24 |     }
  25 | }
  26 | 
```