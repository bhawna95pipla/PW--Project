import {expect} from '@playwright/test';


const locators = {

navigation : {
    backToShop : "[class*='backToShop']"
}

};


class HomePage{

    constructor(page){
        this.page= page;
    }

    async openWebsite(expectedTitle, expectedUrl) {

    this.page.once('dialog', async dialog=> {
    await expect(dialog.message()).toContain("LANDS' END");
    await dialog.accept();
});
    await this.page.goto("https://www.landsend.com/");

    await this.page.click(locators.navigation.backToShop);

    await expect(this.page).toHaveTitle(expectedTitle);

    await expect (this.page).toHaveURL(expectedUrl)
    }
 
};


export {HomePage};