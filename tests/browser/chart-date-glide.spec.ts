import {test,expect} from '@playwright/test';

// Use a real mobile touch stream, not a click on the pre-painted neighboring pill.
async function swipeCalendar(page:import('@playwright/test').Page,direction:'previous'|'next'){
 const calendar=page.getByTestId('daily-date-carousel').filter({visible:true}).last();
 const bounds=await calendar.boundingBox();
 expect(bounds).toBeTruthy();
 const cdp=await page.context().newCDPSession(page);
 const y=bounds!.y+bounds!.height/2;
 const start=bounds!.x+bounds!.width*(direction==='previous'?.23:.77);
 const end=bounds!.x+bounds!.width*(direction==='previous'?.77:.23);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:start,y}]});
 for(let i=1;i<=8;i++){
  await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:start+(end-start)*i/8,y}]});
  await page.waitForTimeout(16); // Physically paced touch moves, not an app-state timeout.
 }
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await cdp.detach();
}
test('weekly swipes commit the actual day, totals, and header date in both directions',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile touch behavior');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.goto('/today?day=2026-10-21');
 const calendar=page.getByTestId('daily-date-carousel').filter({visible:true}).last();
 const calories=page.getByTestId('metric-daily-calories');
 await expect(calendar.getByRole('button',{name:'View Wed Oct 21 2026'})).toHaveAttribute('aria-current','date');
 await expect(calendar.locator('[aria-current="date"]')).toHaveCount(1);
 const before=await calories.innerText();
 await swipeCalendar(page,'previous');
 await expect(calendar.getByRole('button',{name:'View Wed Oct 14 2026'})).toHaveAttribute('aria-current','date');
 await expect(calendar.locator('[aria-current="date"]')).toHaveCount(1);
 await expect.poll(async()=>calories.innerText()).not.toBe(before);
 const selectedCell=calendar.locator('[aria-current="date"]');
 expect(await selectedCell.evaluate(el=>[...el.querySelectorAll('*')].every(child=>
  getComputedStyle(child).color==='rgb(255, 255, 255)'))).toBe(true);
 const scroller=page.getByTestId('screen-scroll');
 await scroller.evaluate(node=>{node.scrollTop=185;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toContainText('Oct 14');
 await scroller.evaluate(node=>{node.scrollTop=0;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toHaveCount(0);
 await swipeCalendar(page,'next');
 await expect(calendar.getByRole('button',{name:'View Wed Oct 21 2026'})).toHaveAttribute('aria-current','date');
 await expect.poll(async()=>calories.innerText()).toBe(before);
 await expect(calendar.locator('[aria-current="date"]')).toHaveCount(1);
});
test('bottom navigation highlight keeps its DOM instance and translates after navigation',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const bar=page.getByTestId('bottom-active-indicator').filter({visible:true}).first();
 await bar.evaluate(el=>el.setAttribute('data-stable-nav','yes'));
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).first().getByRole('button',{name:'Insights',exact:true}).click();
 await expect(bar).toHaveAttribute('data-stable-nav','yes');
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).first().getByRole('button',{name:'Library',exact:true}).click();
 await expect(bar).toHaveAttribute('data-stable-nav','yes');
});
test('monthly and yearly Y ticks adapt and X labels stay readable and sparse',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).last().getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-calories').filter({visible:true}).last().click();
 const chart=page.getByTestId('fixed-trend-chart').filter({visible:true}).last();
 for(const [period,min,max] of [['Monthly',6,8],['Yearly',5,7]] as const){
  await page.getByRole('button',{name:period+' view'}).last().click();
  await expect(chart.getByTestId('chart-y-axis-tick')).toHaveCount(4);
  const ticks=chart.getByTestId('chart-x-visible-tick');
  expect(await ticks.count()).toBeGreaterThanOrEqual(min);
  expect(await ticks.count()).toBeLessThanOrEqual(max);
  await expect(chart.getByTestId('chart-y-axis-line')).toBeVisible();
 }
});
