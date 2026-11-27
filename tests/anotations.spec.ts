import {test, expect} from '@playwright/test'


test.skip("Test1", async()=>{
    console.log("Test1");
    
})

test.fixme("Test2", async()=>{
    console.log("Test2");
    
})

test.fail("Test3", async()=>{
    expect(25).toBe(20)
    console.log("Test3");  
})

test("Test4", async()=>{
    console.log("Test4");
    
})

test("Test5", async ({page})=>{
    //test.slow()
    await page.goto("https://practicetestautomation.com/practice-test-login/")
    await page.locator("#username").fill("student")
    await expect(page.getByRole("textbox", {name:'Username'})).toHaveValue("student")
    await page.getByLabel("Password").pressSequentially("Password123")
    await page.getByText("Submit", {exact: true}).nth(0).click()
})
   