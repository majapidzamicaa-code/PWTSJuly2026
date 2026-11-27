import {test, expect} from '@playwright/test'

test("Moj prvi test", async({page})=>{

     const email = `marija_${Date.now()}@test.com`
     const pass = 'Test123!@'

     await page.goto("https://rahulshettyacademy.com/client/#/auth/login")

     await page.getByRole('link', {name: 'Register'}).click()

     await expect(page).toHaveURL(/register/)

     await page.getByPlaceholder("First Name").fill("Marija")
     await expect(page.getByPlaceholder("First Name")).toHaveValue("Marija")

     const LastName = page.getByPlaceholder("Last Name")
     await LastName.fill("Testira")
     await expect(LastName).toHaveValue("Testira")

     const UserEmail = page.locator('#userEmail')
     await UserEmail.fill(email)
     await expect(UserEmail).toHaveValue(email)

     const PhoneNumber = page.getByPlaceholder("enter your number")
     await PhoneNumber.fill("1234567890")
     await expect(PhoneNumber).toHaveValue("1234567890")

     const femail = page.getByRole('radio', {name: "Female"})
     await femail.check()
     await expect(femail).toBeChecked()

     const occupation = page.locator('select[formcontrolname="occupation"]')
     await occupation.selectOption({ label: 'Engineer'})
     await expect(occupation).toHaveValue(/Engineer/)

     const password = page.locator('#userPassword')
     await password.fill(pass)
     await expect(password).toHaveAttribute('type', 'password')

     const confirmPassword = page.getByPlaceholder("Confirm Passsword")
     await confirmPassword.fill(pass)
     await expect(confirmPassword).toHaveAttribute('type', 'password')

     const ageCheckbox = page.getByRole('checkbox')
     await ageCheckbox.check()
     await expect(ageCheckbox).toBeChecked()
     await page.waitForTimeout(2000)


     await page.getByRole('button', {name: 'Register'}).click()
     await page.waitForTimeout(2000)












})