import{test,expect} from '@playwright/test';
import {HomePage} from '../pageObjects/HomePage';
import {SearchPage} from '../pageObjects/SearchPage';


test.beforeEach(async({page}) => {

    const homepage = new HomePage(page);
   
    await homepage.openWebsite(/Lands' End/i, "https://www.landsend.com/");
});

test('Search', async({page})=> {

  const searchPage = new SearchPage(page);
 
  await searchPage.searchProduct("What are you shopping for?", "Shoes");
  
  await searchPage.clearSearch("What are you shopping for?");

});




