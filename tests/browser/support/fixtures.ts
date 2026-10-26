import {test as base,expect,type Page} from '@playwright/test';

// One authoritative wall-clock anchor for all browser/E2E regression scenarios.
// Playwright's install() controls the browser clock; tests must never calculate expected
// application dates from the unfrozen Node/CI host clock. The real app clock is unaffected.
export const BROWSER_CLOCK_ISO='2026-10-22T12:00:00.000Z';
export const BROWSER_FIXED_DAY=BROWSER_CLOCK_ISO.slice(0,10);
export function fixedBrowserDayOffset(days:number):string{
 const fixed=new Date(BROWSER_CLOCK_ISO);
 fixed.setUTCDate(fixed.getUTCDate()+days);
 return fixed.toISOString().slice(0,10);
}
// install() advances timers/animations; setFixedTime() can stall Animated completion.
export const test=base.extend({
 page:async({page},use)=>{
  await page.clock.install({time:new Date(BROWSER_CLOCK_ISO)});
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
