# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: LoginPageTestUsinEnv.spec.ts >> @smoke @regression Login into application using correct credentials
- Location: tests/LoginPageTestUsinEnv.spec.ts:12:5

# Error details

```
Error: page.goto: url: expected string, got undefined
```

# Test source

```ts
  1  | 
  2  | // locators and methods related to the Login Page ONLY
  3  | 
  4  | import { Locator, Page} from "@playwright/test";
  5  | 
  6  | export class LoginPage{
  7  | 
  8  |     // Locators - properties
  9  | 
  10 |     private page: Page
  11 |     private email: Locator
  12 |     private password: Locator 
  13 |     private loginBtn: Locator
  14 |     errorMessage: Locator
  15 |     homePageIdentifier: Locator 
  16 | 
  17 |     constructor(page: Page){
  18 |         this.page = page 
  19 |         this.email = this.page.getByPlaceholder("email@example.com")
  20 |         this.password = this.page.getByPlaceholder("enter your passsword")
  21 |         this.loginBtn = this.page.locator('#login')
  22 |         this.homePageIdentifier = this.page.locator("[routerlink='/dashboard/']")
  23 |         this.errorMessage = this.page.locator("#toast-container")
  24 |         
  25 |     }
  26 |         //Metgods
  27 | 
  28 |         async launchURL(url: string){
> 29 |             await this.page.goto(url)
     |                             ^ Error: page.goto: url: expected string, got undefined
  30 | 
  31 |             
  32 |         }
  33 | 
  34 |         async loginIntoApplication(username:string, passsword:string){
  35 |             await this.email.fill(username)
  36 |             await this.password.fill(passsword)
  37 |             await this.loginBtn.click()
  38 |         }
  39 | 
  40 | 
  41 | 
  42 | 
  43 | 
  44 | }
  45 | 
```