import{test,expect} from '@playwright/test';


test('Search', async({page}) => {

    await page.goto("https://www.landsend.com/");

    page.on('dialog', async dialog=> {
    await expect(dialog.message()).toContain("LANDS' END");
    await dialog.accept();
});

    await page.click("[class*='backToShop']");



await expect(page).toHaveTitle(/Lands' End/i);

const searchInput = page.locator("[id*='search-input']");
await expect(searchInput).toHaveAttribute("placeholder", "What are you shopping for?");

await searchInput.fill("Shoes");

const suggestions = page.locator("li[class*='categories']");
await expect(suggestions.first()).toBeVisible();

const suggestedProducts = await suggestions.allTextContents();
for(let product of suggestedProducts){
    console.log(product);
}

const clearButton= page.locator("i[class*='clear']");
await clearButton.click();
await expect(searchInput).toHaveAttribute("placeholder", "What are you shopping for?");


await page.waitForTimeout(2000);

});