import{ test, expect} from '@playwright/test';

test('Sauce demo',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
})