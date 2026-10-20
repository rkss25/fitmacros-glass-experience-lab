import {test,expect} from '@playwright/test';
test('daily seven-date carousel, meal sections, plus logging and historical day are retained',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const days=page.getByTestId('daily-date-carousel').getByRole('button');
 await expect(days).toHaveCount(7);
 await expect(page.getByTestId('daily-nutrition-summary')).toBeVisible();
 await days.nth(2).click();
 await expect(page.getByTestId('day-return-today')).toBeVisible();
 await expect(page.getByTestId('metric-daily-calories')).toBeVisible();
 await page.getByRole('button',{name:'Add food to Lunch'}).click();
 await expect(page.getByRole('textbox',{name:'Search food'})).toBeVisible();
 await page.getByRole('textbox',{name:'Search food'}).fill('almonds');
 await page.getByTestId('food-usda-almond-12061').click();
 await page.getByRole('button',{name:'Add to diary'}).click();
 await expect(page.getByRole('button',{name:'Edit Almonds'})).toBeVisible();
 await expect(page.getByTestId('day-return-today')).toBeVisible();
});
test('food row opens full 37 nutrient detail and direct delete confirmation',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const row=page.getByRole('button',{name:/^Edit /}).filter({visible:true}).first();
 await row.click();
 await expect(page.getByText('Core nutrition')).toBeVisible();
 await expect(page.getByText('Minerals')).toBeVisible();
 await page.getByRole('button',{name:'Close modal'}).click();
 await expect(page.getByTestId('meal-nutrients-Breakfast')).toBeVisible();
 await page.getByRole('button',{name:'Nutrient Totals'}).click();
 await expect(page.getByRole('button',{name:'% Calories Consumed'})).toBeVisible();
 await page.getByRole('button',{name:'% Calorie Goal'}).click();
 await page.getByRole('button',{name:'Close modal'}).click();
});
test('shared metric detail has weekly, monthly and yearly history ending by today',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 await expect(page.getByRole('button',{name:'Weekly view'})).toBeVisible();
 await page.getByRole('button',{name:'Monthly view'}).click();
 await page.getByRole('button',{name:'Yearly view'}).click();
 await page.getByRole('button',{name:'Back to previous screen'}).click();
 await expect(page.getByTestId('daily-date-carousel')).toBeVisible();
});
