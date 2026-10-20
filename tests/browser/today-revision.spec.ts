import {test,expect} from '@playwright/test';

test('diary date selection, empty meals, collapse and meal-specific add work',async({page})=>{
 const errors:string[]=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('daily-nutrition-summary').filter({visible:true})).toBeVisible();
 await expect(page.getByText('Meals',{exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:/^Edit (?!daily goals)/}).filter({visible:true}).first()).toBeVisible();
 await page.getByTestId('day-previous').filter({visible:true}).click();
 await expect(page.getByTestId('day-return-today').filter({visible:true})).toBeVisible();
 await expect(page.getByText('No foods logged').filter({visible:true})).toHaveCount(4);
 await page.getByRole('button',{name:'Collapse Breakfast'}).click();
 await expect(page.getByRole('button',{name:'Expand Breakfast'})).toBeVisible();
 await page.getByRole('button',{name:'Add food to Lunch'}).click();
 await expect(page.getByRole('textbox',{name:'Search food'})).toBeVisible();
 await page.getByRole('textbox',{name:'Search food'}).fill('almonds');
 await page.getByTestId('food-usda-almond-12061').click();
 await page.getByRole('button',{name:'Add to diary'}).click();
 await expect(page.getByRole('button',{name:'Edit Almonds'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Collapse Lunch'})).toBeVisible();
 await expect(page.getByTestId('day-return-today').filter({visible:true})).toBeVisible();
 await page.getByTestId('day-return-today').filter({visible:true}).click();
 await expect(page.getByTestId('daily-nutrition-summary').filter({visible:true})).toBeVisible();
 await expect(errors).toEqual([]);
});

test('diary displays calorie and P C F values on food rows',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 const diary=page.getByRole('button',{name:/^Edit (?!daily goals)/}).filter({visible:true}).first();
 await expect(diary).toBeVisible();
 await expect(diary.getByText(/P [\d—]/)).toBeVisible();
 await expect(diary.getByText(/C [\d—]/)).toBeVisible();
 await expect(diary.getByText(/F [\d—]/)).toBeVisible();
 await expect(diary.getByText('kcal',{exact:true})).toBeVisible();
});
