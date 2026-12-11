const {test,expect} = require ('@playwright/test');


// Method one using browser fixture
test('Browser context test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    
})

test('Page test', async({page})=>
{
    await page.goto("https://google.com");
    console.log(await page.title());
    await expect(page).toHaveTitle("Google")
})

test.only('Flipkart test', async({page})=>
{
    await page.goto("https://www.flipkart.com/");
    console.log(page.title());
    await expect(page).toHaveURL("https://www.flipkart.com/")
})