import {test,expect} from '@playwright/test';


const locators = {

input : {
    searchInput : "[id*='search-input']"
},

productSuggestions : {
  suggestions : "li[class*='categories']"
},

buttons : {
    clearButton : "i[class*='clear']"
},

navigation : {
    backToShop : "[class*='backToShop']"
}

};


class SearchPage{

    constructor(page){
        this.page= page;
    }

    async openWebsite() {

    this.page.once('dialog', async dialog=> {
    await expect(dialog.message()).toContain("LANDS' END");
    await dialog.accept();
});
    await this.page.goto("https://www.landsend.com/");
    await this.page.click(locators.navigation.backToShop);
    }


    async searchProduct() {

        const searchInput = this.page.locator(locators.input.searchInput);
        await expect(searchInput).toHaveAttribute("placeholder", "What are you shopping for?");

        await searchInput.fill("Shoes");

        const suggestions = this.page.locator(locators.productSuggestions.suggestions);
        await expect(suggestions.first()).toBeVisible();

        const suggestedProducts = await suggestions.allTextContents();
         for(let product of suggestedProducts){
           console.log(product);
          }
    }

    async clearSearch() {

        const clearButton= this.page.locator(locators.buttons.clearButton);
        await clearButton.click();
        await expect(this.page.locator(locators.input.searchInput)).toHaveAttribute("placeholder", "What are you shopping for?");
       
    }    
}


module.exports = {SearchPage};