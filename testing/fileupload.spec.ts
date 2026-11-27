import {test, expect} from '@playwright/test'
import path from 'path'


test ('Handling file upload', async({page})=>{

    await page.goto("https://davidwalsh.name/demo/multiple-file-upload.php")

    await page.locator("#filesToUpload").setInputFiles(["testdata/TestUpload1.docx","testdata/TestUpload2.docx"])

    await expect(page.locator('#fileList li').first()).toContainText("TestUpload1")
    await expect(page.locator('#fileList li').last()).toContainText("TestUpload2")



})