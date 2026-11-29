
// locators and methods related to the Login Page ONLY

import { Locator, Page} from "@playwright/test";

export class LoginPage{

    // Locators - properties

    private page: Page
    private email: Locator
    private password: Locator 
    private loginBtn: Locator
    errorMessage: Locator
    homePageIdentifier: Locator 

    constructor(page: Page){
        this.page = page 
        this.email = this.page.getByPlaceholder("email@example.com")
        this.password = this.page.getByPlaceholder("enter your passsword")
        this.loginBtn = this.page.locator('#login')
        this.homePageIdentifier = this.page.locator("[routerlink='/dashboard/']")
        this.errorMessage = this.page.locator("#toast-container")
        
    }
        //Metgods
        async launchURL(url: string) {
            await this.page.goto(url, { waitUntil: 'domcontentloaded' })
        }

        async loginIntoApplication(username:string, passsword:string){
            await this.email.fill(username)
            await this.password.fill(passsword)
            await this.loginBtn.click()
        }





}
