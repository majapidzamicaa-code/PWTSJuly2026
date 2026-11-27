// testfile.spec.ts
//testfile.test.ts

//1. How to entetr an "input" instide the textbox
//2. Validate if the input field 

import {test, expect} from '@playwright/test'


test("Login into application usig valid credetials", async ({page})=>{

     // Goto the url 
    // fill the username
    // fill the password
    // click on submit button
    // expect if the dashboard page is visible

    // goto(url:string)
    //fill ("string")

    await page.goto("https://practicetestautomation.com/practice-test-login/")

    await page.getByRole("textbox", {name:'Username'}).fill("student")
    await expect(page.getByRole("textbox", {name:'Username'})).toHaveValue("student")
    

    await page.getByLabel("Password").pressSequentially("Password123")

    await page.getByText("Submit", {exact: true}).nth(0).click()

    await expect(page.locator("h1.post-title")).toContainText("Successfully")
    await expect(page.getByText("Log out", {exact: true})).toBeVisible()

})

// select radio/checkbox

test("Handling radion button and checkbox|", async({page})=>{
   await page.goto("https://testautomationpractice.blogspot.com/")

   const radioBtn = page.getByRole('radio', {name:'Female'})

   await radioBtn.click()
   await radioBtn.check()

   //toBeChecked() - 

   await expect(radioBtn).toBeChecked()

   const checkbox = page.getByRole('checkbox', {name: 'Monday'})
 
   await checkbox.click()

   await expect(checkbox).toBeChecked()

   await checkbox.click()

   await expect(checkbox).not.toBeChecked

})

test ('chekiraj sve dane', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    
    for (const day of days) {
        const checkbox = page.getByLabel(day)
        await checkbox.check()
        await expect(checkbox).toBeChecked()
    }

})

test('Get the text from an element', async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")

    const text = await page.locator("h1.title").textContent()

    console.log(text)

    const allTexts = await page.locator("h2.title").allInnerTexts()
    console.log(allTexts)


})