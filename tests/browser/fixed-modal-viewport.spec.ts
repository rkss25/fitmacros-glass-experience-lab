import {test,expect} from './support/fixtures';
import type {Page} from '@playwright/test';

/** Browser verifies layout/behavior only, never native iOS SwiftUI or UIKit. */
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
async function geometry(page:Page){
 return page.getByTestId('meal-destination-fixed-modal').evaluate(el=>{
  const rect=el.getBoundingClientRect();
  return {top:rect.top,bottom:rect.bottom,height:rect.height,viewport:window.innerHeight};
 });
}
test('Copy uses fixed-height bottom-task with one Destination card in changing months',async({page})=>{
 await enter(page);
 const task=await openMealTask(page,'Copy Breakfast entries');
 const card=task.getByTestId('destination-selection-field');
 await expect(card.getByText('Destination',{exact:true})).toBeVisible();
 await expect(task.getByTestId('shared-date-calendar')).toBeVisible();
 const first=await geometry(page);
 expect(first.height).toBeLessThan(first.viewport);
 expect(first.bottom).toBeGreaterThan(first.viewport-40);
 for(let i=0;i<3;i++){
  await task.getByRole('button',{name:'Next month'}).click();
  const now=await geometry(page);
  expect(Math.abs(now.height-first.height)).toBeLessThanOrEqual(3);
  expect(Math.abs(now.top-first.top)).toBeLessThanOrEqual(3);
 }
 await expect(task.getByRole('button',{name:'Confirm copy'})).toBeDisabled();
 await task.getByRole('button',{name:'Close destinations'}).click();
 await expect(task).toHaveCount(0);
});
test('Move remains single-date and cannot submit unchanged destination',async({page})=>{
 await enter(page);
 const task=await openMealTask(page,'Move all Breakfast entries');
 await expect(task.getByTestId('shared-date-calendar')).toBeVisible();
 await expect(task.getByText('Destination',{exact:true})).toBeVisible();
 await expect(task.getByRole('button',{name:'Confirm move'})).toBeDisabled();
 await task.getByRole('button',{name:'Close destinations'}).click();
 await expect(task).toHaveCount(0);
});
