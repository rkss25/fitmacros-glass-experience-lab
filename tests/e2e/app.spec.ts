import {test,expect,navigate,openLogger} from '../browser/support/fixtures';
test('Lab diary, library, Insights and logging modal are navigable',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Continue as Demo User'}).click();
 await expect(page.getByTestId('daily-date-carousel')).toBeVisible();
 await openLogger(page);
 await expect(page.getByRole('button',{name:'Manual Log'})).toBeVisible();
 await page.getByRole('button',{name:'Cancel changes'}).click();
 await navigate(page,'Insights');
 await page.getByTestId('insights-section-edit').click();
 await expect(page.getByTestId('fixed-modal-confirm')).toBeVisible();
 await page.getByTestId('fixed-modal-confirm').click();
 await navigate(page,'Library');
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
 await openLogger(page);
 await page.getByRole('button',{name:'Scan food or barcode'}).click();
 await page.getByRole('button',{name:'Barcode scan'}).click();
 await page.getByRole('textbox',{name:'Barcode number'}).fill('016000275263');
 await page.getByRole('button',{name:'Look up barcode'}).click();
 await expect(page.getByText('Cheerios Original',{exact:true}).first()).toBeVisible();
});
