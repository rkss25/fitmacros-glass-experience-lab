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

async function compareModalHeaderClearances(sheet:import('@playwright/test').Locator,
 header:import('@playwright/test').Locator,leftName:string,rightName:string){
 const left=header.getByRole('button',{name:leftName});
 const right=header.getByRole('button',{name:rightName});
 const [shellBox,leftBox,rightBox]=await Promise.all([
  sheet.boundingBox(),left.boundingBox(),right.boundingBox()
 ]);
 expect(shellBox).not.toBeNull();
 expect(leftBox).not.toBeNull();
 expect(rightBox).not.toBeNull();
 const shell=shellBox!,l=leftBox!,r=rightBox!;
 const leftInset=l.x-shell.x;
 const rightInset=shell.x+shell.width-(r.x+r.width);
 const leftTop=l.y-shell.y,rightTop=r.y-shell.y;
 // Fallback uses one 16px optical clearance on both axes and modal types.
 for(const gap of [leftInset,rightInset,leftTop,rightTop]){
  expect(gap).toBeGreaterThanOrEqual(14);
  expect(gap).toBeLessThanOrEqual(18);
 }
 expect(Math.abs(leftInset-rightInset)).toBeLessThanOrEqual(1);
 expect(Math.abs(leftTop-rightTop)).toBeLessThanOrEqual(1);
 expect(Math.abs(leftInset-leftTop)).toBeLessThanOrEqual(1);
 expect(l.width).toBe(44);
 expect(r.width).toBe(44);
 expect(l.height).toBe(44);
 expect(r.height).toBe(44);
 const title=header.getByRole('heading');
 const titleBox=await title.boundingBox();
 expect(titleBox).not.toBeNull();
 expect(Math.abs((titleBox!.x+titleBox!.width/2)-(shell.x+shell.width/2)))
  .toBeLessThanOrEqual(2);
}

test('FixedModal header keeps mirrored top/side clearance and X closes on one deliberate tap',async({page})=>{
 await enter(page);
 const task=await openMealTask(page,'Copy Breakfast entries');
 const header=task.getByTestId('fixed-modal-header');
 await compareModalHeaderClearances(task,header,'Cancel','Confirm copy');
 await header.getByRole('button',{name:'Cancel'}).click();
 await expect(task).toHaveCount(0);
});

test('Go to Date FloatingModal shares the same clearance, X and Check first-tap behavior',async({page})=>{
 await enter(page);
 const openCalendar=async()=>{
  await page.getByTestId('header-action-pill').getByRole('button',{name:'More actions'}).click();
  await page.getByTestId('header-context-menu').getByRole('button',{name:'Go to Date'}).click();
  const sheet=page.getByTestId('logs-go-to-date-sheet');
  await expect(sheet).toBeVisible();
  return sheet;
 };
 const floating=await openCalendar();
 const header=page.getByTestId('floating-calendar-header');
 await compareModalHeaderClearances(floating,header,'Cancel date selection','Go to selected date');
 await header.getByRole('button',{name:'Cancel date selection'}).click();
 await expect(floating).toHaveCount(0);
 const reopened=await openCalendar();
 await reopened.getByRole('button',{name:'Go to selected date'}).click();
 await expect(reopened).toHaveCount(0);
});
