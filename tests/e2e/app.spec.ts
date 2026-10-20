import {test,expect} from '@playwright/test';
test('Lab diary, library, Insights and logging modal are navigable',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Continue as Demo User'}).click();
 await expect(page.getByTestId('daily-date-carousel')).toBeVisible();
 await page.getByTestId('today-log-food').click();
 await expect(page.getByRole('button',{name:'Manual Log'})).toBeVisible();
 await page.getByRole('button',{name:'Close logging modal'}).click();
 await page.getByRole('button',{name:'Insights'}).click();
 await page.getByRole('button',{name:'Edit widgets'}).click();
 await expect(page.getByRole('button',{name:'Done editing widgets'})).toBeVisible();
 await page.getByRole('button',{name:'Close widget editor'}).click();
 await page.getByRole('button',{name:'Library'}).click();
 await page.getByRole('textbox',{name:'Search library'}).fill('chicken');
 await expect(page.getByText(/Chicken/i).first()).toBeVisible();
});
test('onboarding remains functional and persistent',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Test Onboarding'}).click();
 await expect(page.getByText('Make it yours.')).toBeVisible();
 await page.getByRole('textbox',{name:'Weight (kg)',exact:true}).fill('68');
 await page.getByRole('button',{name:'Lose'}).click();
 await page.getByRole('button',{name:'Save & enter fitmacros'}).click();
 await expect(page.getByTestId('daily-nutrition-summary')).toBeVisible();
 await page.reload();
 await expect(page.getByTestId('daily-nutrition-summary')).toBeVisible();
});
test('verified barcode manual lookup uses offline catalog without fake scans',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Continue as Demo User'}).click();
 await page.getByTestId('today-log-food').click();
 await page.getByRole('button',{name:'Scan food or barcode'}).click();
 await page.getByRole('button',{name:'Change scan mode'}).click();
 await page.getByRole('textbox',{name:'Barcode number'}).fill('016000275263');
 await page.getByRole('button',{name:'Look up barcode'}).click();
 await expect(page.getByText('Cheerios Original',{exact:true}).first()).toBeVisible();
});
