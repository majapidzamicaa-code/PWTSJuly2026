
import {test, expect} from '@playwright/test'
import path from 'path'

test ("Handling file download scenario", async ({page})=>{
 
    await page.goto("https://demoqa.com/upload-download")

    const downloadResult = page.waitForEvent("download")

    await page.locator("#downloadButton").click()

    const download = await downloadResult

    const downloadDir = path.join(__dirname, "../downloads")

    const fileName = await download.suggestedFilename()

    const filePath = await path.join(downloadDir, fileName)

    await download.saveAs(filePath)

    await expect(filePath).toContain(fileName)



     
})