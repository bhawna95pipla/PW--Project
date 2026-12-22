import {test,expect} from '@playwright/test';


const locators = {

input : {
    searchInput : "[id*='search-input']"
},

list : {
  suggestions : "li[class*='categories']"
},

buttons : {
    clearButton : "i[class*='clear']"
},

};


class SearchPage{

    constructor(page){
        this.page= page;
    }


    async searchProduct(placeholder, keyword) {

        const searchInput = this.page.locator(locators.input.searchInput);
        await expect(searchInput).toHaveAttribute("placeholder", placeholder);

        await searchInput.fill(keyword);
        await expect(searchInput).toHaveValue(keyword);

        const suggestions = this.page.locator(locators.list.suggestions);
        await expect(suggestions.first()).toBeVisible();

        const suggestedProducts = await suggestions.allTextContents();
         for(let product of suggestedProducts){
           console.log(product);
          }
    }

    async clearSearch(placeholder) {

        const clearButton= this.page.locator(locators.buttons.clearButton);
        await clearButton.click();
        await expect(this.page.locator(locators.input.searchInput)).toHaveAttribute("placeholder", placeholder);
       
    }    
}


export {SearchPage};