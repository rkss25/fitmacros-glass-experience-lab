import {test,expect} from './support/fixtures';
import type {Page} from '@playwright/test';

async function enter(page:Page){
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
}
async function openMealTask(page:Page,label:'Copy Breakfast entries'|'Move all Breakfast entries'){
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:label}).click();
 const task=page.getByTestId('meal-destination-fixed-modal');
 await expect(task).toBeVisible();
 return task;
}
async function bounds(page:Page){
 return page.getByTestId('meal-destination-fixed-modal').evaluate(el=>{
  const box=el.getBoundingClientRect();
  return {top:box.top,height:box.height,bottom:box.bottom,screen:innerHeight};
 });
}
test('Copy Meal exposes Destination, inline Total and stable calendar across months',async({page})=>{
 await enter(page);
 const task=await openMealTask(page,'Copy Breakfast entries');
 await expect(task.getByTestId('task-source-total')).toBeVisible();
 await expect(task.getByRole('button',{name:'Expand Total'})).toBeVisible();
 await expect(task.getByTestId('shared-date-calendar')).toBeVisible();
 await expect(task.getByTestId('destination-selection-field')).toBeVisible();
 const first=await bounds(page);
 expect(first.bottom).toBeGreaterThan(first.screen-40);
 for(let i=0;i<3;i++){
  await task.getByRole('button',{name:'Next month'}).click();
  const next=await bounds(page);
  expect(Math.abs(next.height-first.height)).toBeLessThanOrEqual(3);
  expect(Math.abs(next.top-first.top)).toBeLessThanOrEqual(3);
 }
 await task.getByRole('button',{name:'Cancel'}).click();
 await expect(task).toHaveCount(0);
});
test('Move has an outlined Destination field and exactly same compact calendar',async({page})=>{
 await enter(page);
 const task=await openMealTask(page,'Move all Breakfast entries');
 await expect(task.getByTestId('shared-date-calendar')).toBeVisible();
 const field=task.getByTestId('destination-selection-field');
 await expect(field).toBeVisible();
 await expect(field.getByText('Destination',{exact:true})).toBeVisible();
 await expect(task.getByRole('button',{name:'Confirm move'})).toBeDisabled();
 await task.getByRole('button',{name:'Cancel'}).click();
 await expect(task).toHaveCount(0);
});
