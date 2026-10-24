import {test,expect} from './support/fixtures';

test('Dark navigation, period and content surfaces follow shared material roles',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 await page.getByTestId('more-appearance').click();
 await page.getByTestId('theme-option-dark').click();
 await page.getByRole('button',{name:'Back to previous screen'}).click();
 const modal=page.getByTestId('more-fixed-modal');
 await expect(modal).toBeVisible();
 await expect.poll(()=>modal.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgb(28, 28, 30)');
 await expect.poll(()=>modal.evaluate(el=>[...el.querySelectorAll('*')]
  .some(e=>getComputedStyle(e).backgroundColor==='rgb(44, 44, 47)'))).toBe(true);
 await page.getByRole('button',{name:'Cancel changes'}).click();
 await expect(modal).toBeHidden();
 const nav=page.getByTestId('bottom-indicator-glass').first();
 await expect.poll(()=>nav.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(5, 5, 7, 0.42)');
 await expect.poll(()=>page.getByTestId('date-selection-fill').nth(1).evaluate(
  el=>getComputedStyle(el).backgroundColor)).toBe('rgb(22, 163, 74)');
 await page.getByTestId('floating-bottom-nav').last().getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-calories').click();
 const period=page.getByTestId('period-active-selection');
 await expect.poll(()=>period.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe('rgba(5, 5, 7, 0.42)');
});

test('Share completes with restored header action after browser system-sharing promise',async({page})=>{
 await page.addInitScript(()=>{
  Object.defineProperty(navigator,'share',{
   configurable:true,
   value:async()=>{const w=window as typeof window & {__shareCalls?:number};
    w.__shareCalls=(w.__shareCalls??0)+1;
    if(w.__shareCalls===2)throw new Error('User cancelled sharing');}
  });
 });
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 await pill.getByRole('button',{name:'Share',exact:true}).click();
 await expect.poll(()=>page.evaluate(()=>(window as typeof window & {__shareCalls?:number}).__shareCalls??0)).toBe(1);
 await expect(pill.getByTestId('header-action-shine-share')).toHaveCount(0);
 await pill.getByRole('button',{name:'Notifications'}).click();
 const modal=page.getByTestId('notifications-fixed-modal');
 await expect(modal).toBeVisible();
 await page.getByTestId('fixed-modal-backdrop').click({position:{x:12,y:15}});
 await expect(modal).toBeHidden();
 await pill.getByRole('button',{name:'Share'}).click();
 await expect.poll(()=>page.evaluate(()=>(window as typeof window & {__shareCalls?:number}).__shareCalls??0)).toBe(2);
 await expect(pill.getByTestId('header-action-shine-share')).toHaveCount(0);
 // Even when the system share promise rejects, another header action must recover.
 await pill.getByRole('button',{name:'Settings'}).click();
 await expect(page.getByTestId('more-fixed-modal')).toBeVisible();
 await page.getByRole('button',{name:'Cancel changes'}).click();
 await expect(page.getByTestId('more-fixed-modal')).toBeHidden();
});

test('Food Log ellipsis pressed overlay is no brighter than other glass actions',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const more=page.getByTestId('meal-ellipsis-Breakfast');
 await expect(more).toBeVisible();
 const overlay=await more.evaluate(el=>[...el.querySelectorAll('*')].find(e=>
  getComputedStyle(e).backgroundColor==='rgba(66, 75, 86, 0.15)')!==undefined);
 expect(overlay).toBe(true);
});
