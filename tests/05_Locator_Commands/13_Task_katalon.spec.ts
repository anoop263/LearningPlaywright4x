import { test, expect, Locator } from "@playwright/test";

test('', async ({ page }) => {
    await page.goto("https://katalon-demo-cura.herokuapp.com/",{
        referer : "https://google.com",
        waitUntil : 'load'
    });

    let makeAppointment: Locator = page.locator("//a[@id='btn-make-appointment']");
    makeAppointment.click();

    await page.waitForTimeout(1000);
    let demoUsername: Locator = page.locator("//input[@value='John Doe']");
    let usernameValue = await demoUsername.inputValue();
    let demoPassword: Locator = page.locator("//input[@value='ThisIsNotAPassword']");
    let passwordValue = await demoPassword.inputValue();

    await page.waitForTimeout(1000);
    let username: Locator = page.locator("//input[@id='txt-username']");
    username.fill(usernameValue);
    let password: Locator = page.locator("//input[@id='txt-password']");
    password.fill(passwordValue);
    let loginButton: Locator = page.locator("//button[@id='btn-login']");
    loginButton.click();

    await page.waitForTimeout(1000);
    let makeAppointmentHeader: Locator = page.locator("//h2[contains (text(), 'Make Appointment')]");
    let makeAppointmentHeaderText = await makeAppointmentHeader.innerText();
    expect(makeAppointmentHeaderText).toContain("Make Appointment");
    console.log(makeAppointmentHeaderText);




});