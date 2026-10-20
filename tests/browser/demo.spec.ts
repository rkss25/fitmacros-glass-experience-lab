import {test,expect} from '@playwright/test';
test('real demo food logging and editable Insights survive reload',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await expect(page.getByText('Today',{exact:true}).first()).toBeVisible();
 await page.getByRole('button',{name:'Food Log'}).first().click();
 await page.getByTestId('food-search').fill('almonds');
 await page.getByTestId('food-usda-almond-12061').click();
 await page.getByTestId('serving-grams').fill('30');
 await page.getByTestId('toggle-nutrition-facts').click();
 await expect(page.getByText('Minerals')).toBeVisible();
 await page.getByTestId('save-food').click();
 await expect(page.getByRole('button',{name:'Edit Almonds'})).toBeVisible();
 await page.getByRole('button',{name:'Insights'}).first().click();
 await page.getByTestId('insight-add').click();
 await page.getByRole('button',{name:'Fiber'}).click();
 await expect(page.getByText('Fiber',{exact:true}).first()).toBeVisible();
 await page.reload();
 await expect(page.getByText('Fiber',{exact:true}).first()).toBeVisible();
});
test('verified barcode maps only to the bundled matching product',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Food Log'}).first().click();
 await page.getByRole('button',{name:'Barcode'}).click();
 await page.getByTestId('barcode-input').fill('016000275263');
 await page.getByTestId('barcode-find').click();
 await page.getByTestId('food-usda-cheerios-2738636').click();
 await expect(page.getByText('Cheerios Original',{exact:true}).first()).toBeVisible();
});
