import {test, expect} from '@playwright/test'

test ("Handling right click and double click", async({page})=>{

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")

    await page.getByText("Double-Click Me To See Alert", {exact:true}).dblclick()

    await page.getByText("right click me", {exact:true}).click({button:"right"})
    await page.waitForTimeout(2000)

    await page.getByText("Delete", {exact:true}).click()
    await page.waitForTimeout(2000)


    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByRole("button", {name:'Copy Text'}).dblclick()
    await page.waitForTimeout(2000)

    await expect(page.locator('#field2')).toHaveValue("Hello World!")

})

test("Handling mose over on an element", async({page})=>{

    await page.goto("https://www.spicejet.com/")
    await page.getByText("Travel Policies", {exact:true}).hover()

    await expect(page.getByTestId("test-id-Baggage Information")).toContainText("Baggage Information")


})

test ("Scrolling the page", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByRole("link",{name:'Download Files'}).click()

    await page.locator('#input3').fill("Scroll down")
    await expect(page.locator('#input3')).toHaveValue("Scroll down")

    await page.locator("textarea#inputText").fill("Scroll up")
    await expect(page.locator("textarea#inputText")).toHaveValue("Scroll up")

}) 

test ("Drag and drop", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const sourceElement = page.locator("div#draggable") 
    const targetElement = page.locator("div#droppable")

    await sourceElement.dragTo(targetElement)

    await expect(page.locator("div#droppable")).toHaveText("Dropped!")

})

test (" Scrolling ", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    await page.getByRole("link",{name: "Download Files"}).scrollIntoViewIfNeeded()

    await page.getByRole("link",{name: "Download Files"}).click()

})

test (" right klik ", async({page})=>{

    await page.goto("https://demo.guru99.com/test/simple_context_menu.html")

    await page.getByText("right click me", {exact:true }).click({button:"right"})

    await page.getByText("Double-Click Me To See Alert", {exact:true }).dblclick()
    

})

test ("mous handeling", async({page})=>{

    await page.goto("https://www.spicejet.com/")
    await page.getByText("Travel Policies", {exact: true}).highlight()
    await page.waitForTimeout(2000)

    await expect(page.getByTestId("test-id-Baggage Information")).toContainText("Baggage Information")


})

test ( " drag and drop ", async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")

    const sourceElement1 = await page.locator("div#draggable")
    const targetElement1 = await page.locator("div#droppable")

    await sourceElement1.dragTo(targetElement1)

    await expect(page.locator("div#droppable p")).toHaveText("Dropped!")

})