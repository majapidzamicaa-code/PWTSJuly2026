import {test, expect} from '@playwright/test'

test("Handling alewrst", async({page})=>{

    await page.goto("https://demoqa.com/alerts")
    
    let prompt = "Alert"

    page.on("dialog",async (dialog)=>{
        await console.log(dialog.message())
        await dialog.accept(prompt)

     })

     page.locator("#alertButton").click()

     page.locator("#promtButton").click()
     await expect(page.locator("#promtButton")).toHaveText('You entered ${promt}')

})