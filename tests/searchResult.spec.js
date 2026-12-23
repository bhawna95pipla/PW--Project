import{test,expect} from '@playwright/test';


test.beforeEach(async({page}) => {

    const homePage = new HomePage(page);

     page.once('dialog', async dialog=> {
        await expect(dialog.message()).toContain("LANDS' END");
        await dialog.accept();
    });
        await page.goto("https://www.landsend.com/");
    
        await page.click(locators.navigation.backToShop);
    
        await expect(page).toHaveTitle(/Lands' End/i);
});