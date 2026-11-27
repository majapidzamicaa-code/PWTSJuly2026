import {test, expect} from "@playwright/test"

test("Handiling Screenshot", async({page})=>{
 
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.screenshot({path:"screenshot/page.jpeg"})
})