import {test,expect} from './support/fixtures';

test('canonical raw fitmacros Egg leads search and defaults to 50 g measured weight',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.goto('/food-log');
 await page.getByTestId('food-search').fill('egg');
 const results=page.locator('[data-testid^="food-"]:not([data-testid="food-search"])');
 await expect(results.first()).toHaveAttribute('data-testid','food-fitmacros-egg-raw');
 await expect(results.first().getByText('Egg',{exact:true})).toBeVisible();
 await results.first().click();
 const editor=page.getByTestId('food-serving-fixed-modal');
 await expect(editor).toBeVisible();
 await expect(editor.getByTestId('serving-grams')).toHaveValue('50');
 await expect(editor.getByText('Weight (g)')).toBeVisible();
 await expect(editor.getByRole('button',{name:'Add to diary'})).toHaveCount(1);
  await expect(editor.getByTestId('fixed-modal-confirm')).toBeVisible();
});

test('food details for existing log remains weight-first and retains editing flow',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Edit Banana'}).click();
 const editor=page.getByTestId('food-details-fixed-modal');
 await expect(editor).toBeVisible();
 await expect(editor.getByTestId('food-details-amount')).toHaveValue('118');
 await expect(editor.getByTestId('food-details-mode-quantity')).toHaveCount(0);
 await editor.getByTestId('food-details-amount').fill('140');
 await expect(editor.getByTestId('food-details-calories')).toBeVisible();
 await editor.getByRole('button',{name:'Save changes'}).click();
 await expect(editor).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Edit Banana'})).toContainText('140 g');
});
