
import {test, expect} from '@playwright/test'

test("Shadow dom element handling", async({page})=>{
await page.goto("https://selectorshub.com/xpath-practice-page/")

await page.getByPlaceholder("Enter pizza name").fill("PIZA")
await expect(page.getByPlaceholder("Enter pizza name")).toHaveValue("PIZA")


})