import{test,expect} from '@playwright/test';


test('Login', async({page}) => {

await page.goto("https://www.landsend.com/");

page.on('dialog', async dialog=> {
    await expect(dialog.message()).toContain("LANDS' END");
    await dialog.accept();
});

    await page.click("[class*='backToShop']");

await page.locator("[class*='sign-in']").click();


await page.locator("[type='email']").fill("practicepw2@gmail.com");
await page.locator("[type='password']").fill("practice_PW_2");

await page.locator("[type='submit']").click();

//await expect(page.locator("i.favorites-icon")).toBeVisible();
await page.waitForTimeout(3000);

await page.locator("[class*='user-icon']").hover();
await expect(page.locator("//p[text()='Good Evening, practicepw']")).toBeVisible();

await page.waitForTimeout(2000);

    
});