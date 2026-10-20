import {test,expect} from '@playwright/test';
test('compact food diary has centered date timeline, editable goals and category cards',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('daily-date-carousel')).toBeVisible();
 await expect(page.getByTestId('metric-daily-calories')).toBeVisible();
 await expect(page.getByRole('button',{name:'Collapse Breakfast'})).toBeVisible();
 await page.getByRole('button',{name:'Edit daily goals'}).click();
 await expect(page.getByRole('button',{name:'Done editing widgets'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Remove Calories'})).toBeDisabled();
 await page.getByRole('button',{name:'Add Fiber'}).click();
 await page.getByRole('button',{name:'Done editing widgets'}).click();
 await expect(page.getByTestId('metric-daily-fiber')).toBeVisible();
 await page.getByRole('button',{name:'Collapse Breakfast'}).click();
 await expect(page.getByRole('button',{name:'Expand Breakfast'})).toBeVisible();
 await page.getByRole('button',{name:'Expand Breakfast'}).click();
 await expect(page.getByTestId('meal-nutrients-Breakfast')).toBeVisible();
});
test('meal-specific Plus opens focused logging and preserves confirmation meal category',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Add food to Lunch'}).click();
 await expect(page.getByRole('button',{name:'Close logging modal'})).toBeVisible();
 await expect(page.getByTestId('floating-bottom-nav').filter({visible:true})).toHaveCount(0);
 await page.getByRole('textbox',{name:'Search or Ask food'}).fill('almonds');
 await page.getByRole('button',{name:/^Choose Almonds/}).first().click();
 await expect(page.getByRole('button',{name:'Choose Lunch'})).toBeVisible();
 await page.getByRole('button',{name:'Confirm food log'}).click();
 await expect(page.getByRole('button',{name:'Edit Almonds'})).toBeVisible();
});
test('weekly stacked source chart and 37-nutrient totals modal open from diary',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 await expect(page.getByRole('button',{name:'Previous week'})).toBeVisible();
 await page.getByRole('button',{name:'Close modal'}).click();
 await page.getByRole('button',{name:'Nutrient Totals'}).click();
 await expect(page.getByRole('button',{name:'% Daily Value'})).toBeVisible();
 await page.getByRole('button',{name:'% Calorie Goal'}).click();
 await expect(page.getByText('Minerals')).toBeVisible();
});
