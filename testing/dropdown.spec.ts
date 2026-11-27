import {test, expect} from '@playwright/test'
/*

test("handling DD - select tag", async({page})=>{

    await page.goto("https://practice.expandtesting.com/dropdown")
    // selectOption()

    const dd = page.locator("#country")
    await dd.selectOption("CO")

    await expect(dd).toHaveValue("CO")

    await dd.selectOption({value:'CN'})
    await page.waitForTimeout(2000)

    await dd.selectOption({label:'Bahamas'})
    await page.waitForTimeout(2000)

    await dd.selectOption({index: 100})
    await page.waitForTimeout(2000)


    await page.goto("https://demoqa.com/select-menu")

    await page.locator('#cars').selectOption(['volvo','opel'])

    await expect(page.locator('#cars')).toHaveValues(['volvo','opel'])

    await page.locator('#cars').selectOption([{value:'opel'},{label:'Audi'}, {index:1}])

})

test("Handling drop down developt using non-selectiv tag", async ({page})=>{

    await page.goto("https://demoqa.com/select-menu")

    await page.locator('#react-select-2-input').click()

    await expect(page.locator('#react-select-2-input'))

    await page.locator("div.css-b62m3t-container").last().click()
    
    await page.getByAltText('Blue',{exact:true})

    

})
*/

test ("Handling dd 1", async({page})=>{

    await page.goto("https://practice.expandtesting.com/dropdown")
    
    const dd = page.locator('#country')
    await dd.selectOption("AF")
        await page.waitForTimeout(2000)


    await expect(dd).toHaveValue("AF")

    await dd.selectOption({value: "AX"})
    await page.waitForTimeout(2000)

    await dd.selectOption({label: "Algeria"})
        await page.waitForTimeout(2000)



})

test (" DropDown Cars", async({page})=>{

    await page.goto("https://demoqa.com/select-menu")

    await page.locator('#cars').selectOption(['volvo', 'opel'])

    await expect(page.locator('#cars')).toHaveValues(['volvo','opel'])

    await page.locator("css-13cymwt-control").click().


})



