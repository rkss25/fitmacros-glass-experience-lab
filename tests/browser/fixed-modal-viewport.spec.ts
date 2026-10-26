import {test,expect} from './support/fixtures';
import type {Page} from '@playwright/test';

type SheetRect={top:number;bottom:number;height:number;viewportHeight:number;offset:number};
async function geometry(page:Page):Promise<SheetRect>{
 return page.getByTestId('meal-destination-fixed-modal').evaluate(el=>{
  const b=el.getBoundingClientRect();
  const transform=getComputedStyle(el).transform;
  return {top:b.top,bottom:b.bottom,height:b.height,
   viewportHeight:window.innerHeight,
   offset:transform==='none'?0:new DOMMatrix(transform).m42};
 });
}
async function stableHeight(page:Page,initial:SheetRect){
 const now=await geometry(page);
 expect(Math.abs(now.height-Math.round(now.viewportHeight*.95))).toBeLessThanOrEqual(4);
 expect(Math.abs(now.bottom-now.viewportHeight)).toBeLessThanOrEqual(4);
 expect(Math.abs(now.height-initial.height)).toBeLessThanOrEqual(2);
 expect(Math.abs(now.top-initial.top)).toBeLessThanOrEqual(2);
}
async function demo(page:Page){
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
}
test('Copy: October-November-December keep six calendar rows, fixed card geometry and 95% sheet',async({page})=>{
 await demo(page);
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Copy Breakfast entries'}).click();
 const sheet=page.getByTestId('meal-destination-fixed-modal');
 await expect(sheet).toBeVisible();
 await expect.poll(async()=>Math.abs((await geometry(page)).offset)).toBeLessThan(1);
 await expect(sheet.getByText('October 2026',{exact:true})).toBeVisible();
 await expect(sheet.locator('[data-testid^="destination-date-"]')).toHaveCount(42);
 const card=sheet.getByTestId('destination-calendar-card');
 const mealHeading=sheet.getByText('Destination Meals',{exact:true});
 const cardFirst=await card.boundingBox();
 const mealFirst=await mealHeading.boundingBox();
 expect(cardFirst).not.toBeNull();
 expect(mealFirst).not.toBeNull();
 const checkInnerPositions=async()=>{
  const nextCard=await card.boundingBox();
  const nextMeal=await mealHeading.boundingBox();
  expect(nextCard).not.toBeNull();
  expect(nextMeal).not.toBeNull();
  expect(Math.abs(nextCard!.height-cardFirst!.height)).toBeLessThanOrEqual(2);
  expect(Math.abs(nextMeal!.y-mealFirst!.y)).toBeLessThanOrEqual(2);
 };
 const first=await geometry(page);
 await stableHeight(page,first);
 await sheet.getByRole('button',{name:'Next destination month'}).click();
 await expect(sheet.getByText('November 2026',{exact:true})).toBeVisible();
 await expect(sheet.locator('[data-testid^="destination-date-"]')).toHaveCount(42);
 await stableHeight(page,first);
 await checkInnerPositions();
 await sheet.getByRole('button',{name:'Next destination month'}).click();
 await expect(sheet.getByText('December 2026',{exact:true})).toBeVisible();
 await expect(sheet.locator('[data-testid^="destination-date-"]')).toHaveCount(42);
 await stableHeight(page,first);
 await checkInnerPositions();
 await sheet.getByRole('button',{name:'Previous destination month'}).click();
 await stableHeight(page,first);
 await checkInnerPositions();
 await expect(sheet.getByRole('button',{name:'Confirm copy'})).toBeDisabled();
 await sheet.getByRole('button',{name:'Close destinations'}).click();
 await expect(sheet).toHaveCount(0);
});
test('Move: six-week calendar cannot resize sheet or automatically move entries',async({page})=>{
 await demo(page);
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Move all Breakfast entries'}).click();
 const sheet=page.getByTestId('meal-destination-fixed-modal');
 await expect(sheet).toBeVisible();
 await expect.poll(async()=>Math.abs((await geometry(page)).offset)).toBeLessThan(1);
 const first=await geometry(page);
 await stableHeight(page,first);
 await sheet.getByRole('button',{name:'Next destination month'}).click();
 await expect(sheet.locator('[data-testid^="destination-date-"]')).toHaveCount(42);
 await stableHeight(page,first);
 await expect(sheet.getByRole('button',{name:'Confirm move'})).toBeDisabled();
 await sheet.getByRole('button',{name:'Close destinations'}).click();
 await expect(page.getByRole('button',{name:'Edit Banana'})).toBeVisible();
});
