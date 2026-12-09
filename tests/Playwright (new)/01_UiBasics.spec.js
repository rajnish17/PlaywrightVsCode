const {test} = require ('@playwright/test');


// Method one using browser fixture
test('Browser context test', async ({browser})=>
{
    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/")
    
})

test('Page test', async({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/") 
})