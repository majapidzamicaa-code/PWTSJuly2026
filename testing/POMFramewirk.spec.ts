import {test, expect} from "@playwright/test"

test("Handling frames", async({page})=>{
    await page.goto("https://demo.automationtesting.in/Frames.html")

    const framePage = page.frameLocator("#singleframe")

    await framePage.locator("[type='text']").first().fill("testing")
    await expect(framePage.locator("[type='text']").first()).toHaveValue("testing")

    await page.getByText("Iframe with in an Iframe", {exact: true}).click()

    const outerFrame = page.frameLocator("#Multiple iframe")
    const innerFrame = outerFrame.frameLocator(".iframe-container iframe")

    await innerFrame.locator("[type='text']").first().fill("Novi test")
    await expect(innerFrame.locator("[type='text']").first()).toHaveValue("Novi test")

    await page.getByText("Home", {exact: true}).click()
    await expect(page.getByPlaceholder("Email id for Sign Up")).toBeVisible()


})