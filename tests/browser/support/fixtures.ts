import {test as base,expect,type Page} from '@playwright/test';

// Pin the calendar day while allowing Date.now()/animation frames to advance normally.
// setFixedTime freezes Date.now() and can deadlock React Native Animated completion.
// This fixture never changes the clock in the real native or user app.
export const test=base.extend({
 page:async({page},use)=>{
  await page.clock.install({time:new Date('2026-10-22T12:00:00.000Z')});
  await use(page);
 }
});
export {expect};

// Exercise real sidebar on desktop and the floating capsule on mobile.
export async function navigate(page:Page,destination:'Food Logs'|'Insights'|'Library'|'Simulator'){
 const mobile=page.getByTestId('floating-bottom-nav');
 if(await mobile.isVisible())await mobile.getByRole('button',{name:destination==='Food Logs'?'Food Log':destination,exact:true}).click();
 else await page.getByRole('button',{name:destination,exact:true}).click();
}
export async function openLogger(page:Page){
 const plus=page.getByTestId('today-log-food');
 if(await plus.isVisible())await plus.click();
 else await page.getByRole('button',{name:'Log food',exact:true}).click();
}
