import {test,expect,fixedBrowserDayOffset} from './support/fixtures';

async function demo(page:import('@playwright/test').Page){
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
}
async function rejectDemoWrites(page:import('@playwright/test').Page){
 await page.evaluate(()=>{
  const proto=Storage.prototype as typeof Storage.prototype&{__originalLabSet?:Storage['setItem']};
  if(!proto.__originalLabSet)proto.__originalLabSet=proto.setItem;
  proto.setItem=function(key:string,value:string){
   if(key.includes('fitmacros-lab-demo-v1'))throw new Error('Simulated unavailable storage');
   return proto.__originalLabSet!.call(this,key,value);
  };
 });
}
async function restoreDemoWrites(page:import('@playwright/test').Page){
 await page.evaluate(()=>{
  const proto=Storage.prototype as typeof Storage.prototype&{__originalLabSet?:Storage['setItem']};
  if(proto.__originalLabSet){proto.setItem=proto.__originalLabSet;delete proto.__originalLabSet;}
 });
}

test('moving generated-history Breakfast persists across reload and never resurrects the source',async({page})=>{
 await demo(page);
 // Generated history is anchored to Playwright's browser day, not the host date.
 const source=fixedBrowserDayOffset(-12);
 const destination=fixedBrowserDayOffset(-11);
 await page.goto('/today?day='+source);
 // Prove this is the never-before-edited generated-history entry, not a seed row.
 const historicalId='meal-entry-demo-history-12-0';
 const sourceEdit=page.getByTestId(historicalId);
 await expect(sourceEdit).toBeVisible();
 const foodName=await sourceEdit.getAttribute('aria-label');
 expect(foodName).toMatch(/^Edit /);
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Move all Breakfast entries'}).click();
 const sheet=page.getByTestId('meal-destination-fixed-modal');
 await expect(sheet).toBeVisible();
 await sheet.getByTestId('destination-date-'+destination).click();
 await expect(sheet.getByRole('button',{name:'Confirm move'})).toBeEnabled();
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(sheet).toHaveCount(0);
 await expect(page.getByText(/moved to Breakfast/)).toBeVisible();
 await page.reload();
 await expect(page.getByTestId(historicalId)).toHaveCount(0);
 await page.goto('/today?day='+destination);
 await expect(page.getByTestId(historicalId)).toHaveCount(1);
 await expect(page.getByTestId(historicalId)).toHaveAttribute('aria-label',foodName!);
 await page.reload();
 await expect(page.getByTestId(historicalId)).toHaveCount(1);
 await page.goto('/today?day='+source);
 await expect(page.getByTestId(historicalId)).toHaveCount(0);
});

test('Food Search keeps its editor open on rejected persistence and completes after retry',async({page})=>{
 await demo(page);
 await page.goto('/food-log');
 await page.getByTestId('food-search').fill('egg');
 await page.getByTestId('food-fitmacros-egg-raw').click();
 const sheet=page.getByTestId('food-serving-fixed-modal');
 await expect(sheet).toBeVisible();
 await sheet.getByTestId('serving-grams').fill('51');
 await rejectDemoWrites(page);
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(sheet.getByRole('alert')).toBeVisible();
 await expect(sheet).toBeVisible();
 await restoreDemoWrites(page);
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(page).toHaveURL(/\/today(?:\?|$)/);
 await expect(sheet).toHaveCount(0);
});

test('Edit Food does not close after rejected write and allows an explicit retry',async({page})=>{
 await demo(page);
 await page.getByRole('button',{name:'Edit Banana'}).click();
 const sheet=page.getByTestId('food-details-fixed-modal');
 await sheet.getByTestId('food-details-amount').fill('140');
 await rejectDemoWrites(page);
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(sheet.getByText('Could not save this edit. Try again.')).toBeVisible();
 await expect(sheet).toBeVisible();
 await restoreDemoWrites(page);
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(sheet).toHaveCount(0);
 await page.reload();
 await expect(page.getByRole('button',{name:'Edit Banana'})).toContainText('140 g');
});

test('Move retry after unavailable storage cannot display a premature success message',async({page})=>{
 await demo(page);
 // Generated history is anchored to Playwright's browser day, not the host date.
 const source=fixedBrowserDayOffset(-12);
 const destination=fixedBrowserDayOffset(-11);
 await page.goto('/today?day='+source);
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Move all Breakfast entries'}).click();
 const sheet=page.getByTestId('meal-destination-fixed-modal');
 await sheet.getByTestId('destination-date-'+destination).click();
 await rejectDemoWrites(page);
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(sheet.getByText('Could not move entries. Try again.')).toBeVisible();
 await expect(page.getByText(/moved to Breakfast/)).toHaveCount(0);
 await restoreDemoWrites(page);
 await sheet.getByTestId('fixed-modal-confirm').click();
 await expect(sheet).toHaveCount(0);
 await expect(page.getByText(/moved to Breakfast/)).toBeVisible();
});
