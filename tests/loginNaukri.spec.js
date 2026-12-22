import{test,expect} from '@playwright/test';


test('Login', async({page}) => {

await page.goto("https://www.naukri.com/");

await page.locator("[id*='login']").click();


await page.locator("[aria-label*='Email']").fill("practicepw2@gmail.com");
await page.locator("[aria-label*='Password']").fill("practice_PW_2");

await page.locator("button[type='submit']").click();

//await expect(page.locator("i.favorites-icon")).toBeVisible();
await page.waitForTimeout(2000);

await expect(page.locator("[title='practicePW']")).toBeVisible();

await page.waitForTimeout(2000);

    
})