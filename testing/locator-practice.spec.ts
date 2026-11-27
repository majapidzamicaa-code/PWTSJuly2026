import {test, expect}  from '@playwright/test'

test('Login from locators', async({page})=>{
    
    //open the page
    await page.goto('https://practicetestautomation.com/practice-test-login/')

    // Enter username
    await page.locator('#username').fill('student')

    await page.locator('#password').fill('Password123')

    await page.getByRole('button',{name: 'Submit'}).click()

    await expect(page).toHaveURL(/logged-in-successfully/)
})

test('Login from XPath', async({page})=>{
    
    //open the page
    await page.goto('https://practicetestautomation.com/practice-test-login/')

    // Enter username
    await page.locator('//input[@id="username"]').fill('student')

    await page.locator('//input[@type="password"]').fill('Password123')

    await page.locator('//button[@id="submit"]').click()

    await expect(page.locator("h1.post-title")).toHaveText("Logged In Successfully")
})

test('UIBasics', async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const checkboxes = page.getByRole("checkbox")
    const count = await checkboxes.count()

    for (let i=0; i < count; i++){

        await checkboxes.nth(i).check()

    }

    for (let i=0; i < count; i++){

        await expect(checkboxes.nth(i)).toBeChecked

    }


})