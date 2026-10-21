import {test,expect} from '@playwright/test';
test('weekly swipe selects actual day and keeps totals in sync with selected typography',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.goto('/today?day=2026-10-21');
 const calendar=page.getByTestId('daily-date-carousel').filter({visible:true}).last();
 await expect(calendar).toBeVisible();
 await expect(calendar.getByRole('button',{name:'View Wed Oct 21 2026'})).toHaveAttribute('aria-selected','true');
 const current=await calendar.locator('[aria-selected="true"]').first().getAttribute('aria-label');
 const calories=page.getByTestId('metric-daily-calories');
 const before=await calories.innerText();
 const rect=await calendar.boundingBox();expect(rect).toBeTruthy();
 const cdp=await page.context().newCDPSession(page);
 const y=rect!.y+rect!.height/2,start=rect!.x+rect!.width*.23,end=rect!.x+rect!.width*.79;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:start,y}]});
 for(let i=1;i<=8;i++)await cdp.send('Input.dispatchTouchEvent',{
  type:'touchMove',touchPoints:[{x:start+(end-start)*i/8,y}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await expect(calendar.getByRole('button',{name:'View Wed Oct 14 2026'})).toHaveAttribute('aria-selected','true');
 await expect.poll(async()=>calories.innerText()).not.toBe(before);
 await expect.poll(async()=>calendar.locator('[aria-selected="true"]').first().getAttribute('aria-label')).not.toBe(current);
 const selectedCell=calendar.locator('[aria-selected="true"]').first();
 expect(await selectedCell.evaluate(el=>[...el.querySelectorAll('*')].some(child=>
  getComputedStyle(child).color==='rgb(255, 255, 255)'))).toBe(true);
 await expect(calories).toBeVisible();
 const date=await calendar.locator('[aria-selected="true"]').first().getAttribute('aria-label');
 expect(date).toContain('Oct 14 2026');
 expect(await calories.innerText()).not.toBe(before);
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
