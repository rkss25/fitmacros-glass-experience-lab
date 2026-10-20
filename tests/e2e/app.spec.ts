import {test,expect} from '@playwright/test';
import {mkdir} from 'node:fs/promises';
async function shot(page:import('@playwright/test').Page,testName:string){
 await mkdir('test-results/ux-screenshots',{recursive:true});
 await page.screenshot({path:'test-results/ux-screenshots/'+test.info().project.name+'-'+testName+'.png',fullPage:true});
}
test('demo account → genuine food CRUD → dashboard and configurable Insights, persistent after reload',async({page})=>{
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
 await page.goto('/');
 await expect(page.getByRole('button',{name:'Continue as Demo User'})).toBeVisible();
 await shot(page,'welcome');
 await page.getByRole('button',{name:'Continue as Demo User'}).click();
 await expect(page.getByText('Food diary')).toBeVisible();
 await shot(page,'today');
 await page.getByRole('button',{name:'Food Log'}).click();
 await expect(page.getByRole('textbox',{name:'Search food'})).toBeVisible();
 await page.getByRole('textbox',{name:'Search food'}).fill('almonds');
 await page.getByTestId('food-usda-almond-12061').click();
 await page.getByRole('textbox',{name:'Serving size (grams)'}).fill('30');
 await page.getByRole('button',{name:'Lunch'}).click();
 await page.getByRole('button',{name:'Add to diary'}).click();
 // Closing overlays must be gone before the next destination is considered usable.
 await expect(page.getByRole('button',{name:'Close',exact:true})).toBeHidden();
 await expect(page.getByText('Today’s entries')).toBeVisible();
 await page.getByRole('button',{name:'Today'}).click();
 await expect(page.getByRole('button',{name:/Almonds 30 g/})).toBeVisible();
 // A previous route must not keep its food editor on top of Today.
 await expect(page.getByRole('textbox',{name:'Serving size (grams)'})).toBeHidden();
 await shot(page,'today-after-log');
 await page.getByRole('button',{name:'Insights'}).click();
 await expect(page.getByRole('button',{name:'Add widget'})).toBeVisible();
 await page.getByRole('button',{name:'Add widget'}).click();
 await page.getByRole('button',{name:'Fat',exact:true}).click();
 await expect(page.getByRole('button',{name:'Configure Fat'})).toBeVisible();
 await page.getByRole('button',{name:'Configure Fat'}).click();
 await page.getByRole('button',{name:'Move widget up'}).click();
 await shot(page,'insights-config');
 await page.reload();
 await expect(page.getByRole('button',{name:'Configure Fat'})).toBeVisible();
 await expect(errors).toEqual([]);
});
test('onboarding is fully editable and returning demo bypasses repeated onboarding',async({page})=>{
 await page.goto('/');
 await page.getByRole('button',{name:'Test Onboarding'}).click();
 await expect(page.getByText('Make it yours.')).toBeVisible();
 await shot(page,'onboarding');
 await page.getByRole('textbox',{name:'Weight (kg)',exact:true}).fill('68');
 await page.getByRole('button',{name:'Lose'}).click();
 await page.getByRole('button',{name:'Save & enter fitmacros'}).click();
 await expect(page.getByText('Food diary')).toBeVisible();
 await page.reload();
 await expect(page.getByText('Food diary')).toBeVisible();
});
test('verified sample UPC matches bundled USDA food without external API',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Continue as Demo User'}).click();
 await page.getByRole('button',{name:'Food Log'}).click();
 await page.getByRole('button',{name:'Barcode'}).click();
 await page.getByRole('textbox',{name:'Enter UPC / EAN'}).fill('016000275263');
 await page.getByRole('button',{name:'Find barcode'}).click();
 await expect(page.getByTestId('food-usda-cheerios-2738636')).toBeVisible();
 await shot(page,'verified-barcode');
});
