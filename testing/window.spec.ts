import {test, expect} from '@playwright/test'

test ("Handling multiple windows", async({page})=>{

     await page.goto("https://demo.automationtesting.in/Windows.html")

     const page1 = page.waitForEvent("popup")


     await page.locator("#Tabbed button").click()
     const newPage = await page1
     console.log(newPage)

})