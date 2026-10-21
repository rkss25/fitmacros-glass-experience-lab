import {test,expect} from '@playwright/test';

test('the top-action glass pill keeps one DOM instance across all four screens',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile navigation controls');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await pill.evaluate(node=>node.setAttribute('data-instance-proof','persisted'));
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).last().getByRole('button',{name:'Insights',exact:true}).click();
 await expect(pill).toHaveAttribute('data-instance-proof','persisted');
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).last().getByRole('button',{name:'Library',exact:true}).click();
 await expect(pill).toHaveAttribute('data-instance-proof','persisted');
 await expect(pill.getByRole('button',{name:'Settings'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Share'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).last().getByRole('button',{name:'Simulator',exact:true}).click();
 await expect(pill).toHaveAttribute('data-instance-proof','persisted');
 await page.getByTestId('floating-bottom-nav').filter({visible:true}).last().getByRole('button',{name:'Food Log',exact:true}).click();
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
});
test('header fade ends at action pill, weekly selections remain clipped, and the nav indicator follows a spring',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile chrome');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const geometry=await page.evaluate(()=>{
  const pill=document.querySelector('[data-testid="header-action-pill"]') as HTMLElement;
  const root=(edge:'top'|'bottom')=>document.querySelector('[data-testid="'+edge+'-navigation-blur"]') as HTMLElement;
  const layers=(edge:'top'|'bottom')=>['soft','medium','strong'].map(name=>{
   const el=root(edge).querySelector('[data-testid="'+edge+'-blur-'+name+'"]') as HTMLElement;
   return {name,blur:getComputedStyle(el).backdropFilter,mask:getComputedStyle(el).maskImage};
  });
  return {pillBottom:pill.getBoundingClientRect().bottom,fadeBottom:root('top').getBoundingClientRect().bottom,
   top:layers('top'),bottom:layers('bottom'),
   topTint:getComputedStyle(root('top').querySelector('[data-testid="top-blur-tint"]')!).maskImage,
   bottomTint:getComputedStyle(root('bottom').querySelector('[data-testid="bottom-blur-tint"]')!).maskImage,
   rootColor:getComputedStyle(root('top')).backgroundColor};
 });
 expect(Math.abs(geometry.fadeBottom-geometry.pillBottom)).toBeLessThan(8);
 expect(geometry.top).toHaveLength(3);
 expect(geometry.bottom).toHaveLength(3);
 expect(geometry.top.map(layer=>layer.blur)).toEqual(geometry.bottom.map(layer=>layer.blur));
 expect(geometry.top.map(layer=>layer.blur)).toEqual(['blur(10px)','blur(17px)','blur(29px)']);
 for(let i=0;i<3;i++){
  expect(geometry.top[i]!.mask).toContain('to bottom');
  expect(geometry.bottom[i]!.mask).toContain('to top');
  expect(geometry.top[i]!.mask.replace('to bottom','to top')).toBe(geometry.bottom[i]!.mask);
 }
 expect(geometry.topTint).toContain('to bottom');
 expect(geometry.bottomTint).toContain('to top');
 expect(geometry.topTint.replace('to bottom','to top')).toBe(geometry.bottomTint);
 expect(geometry.rootColor).toBe('rgba(0, 0, 0, 0)');
 const pages=page.getByTestId('weekly-date-page');
 await expect(pages).toHaveCount(3);
 for(const pagePanel of await pages.all())expect(await pagePanel.evaluate(el=>getComputedStyle(el).overflow)).toBe('hidden');
 await expect(page.getByTestId('bottom-active-indicator')).toBeVisible();
 // Keep the concealment gradual, but fully hide the calendar under the title.
 const scroller=page.getByTestId('screen-scroll');
 await scroller.evaluate(node=>{node.scrollTop=94;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toHaveCount(0);
 await scroller.evaluate(node=>{node.scrollTop=180;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toBeVisible();
 await page.screenshot({path:'test-results/food-logs-strong-header-fade.png'});
 await scroller.evaluate(node=>{node.scrollTop=0;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toHaveCount(0);
});
test('detail charts render a baseline, with bars anchored to it and dates below it',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-calories').click();
 const chart=page.getByTestId('fixed-trend-chart').filter({visible:true}).last();
 const baseline=chart.getByTestId('chart-x-axis-baseline');
 const labels=chart.getByTestId('chart-x-labels');
 for(const mode of ['Weekly','Monthly','Yearly']){
  await page.getByRole('button',{name:mode+' view'}).click();
  await expect(baseline).toBeVisible();
  const b=await baseline.boundingBox(),l=await labels.boundingBox();
  expect(l!.y).toBeGreaterThanOrEqual(b!.y+b!.height+4);
  for(const bar of await chart.locator('[data-testid^="chart-bar-"]').all()){
   if(await bar.isVisible()){
    const rect=await bar.boundingBox();
    expect(Math.abs((rect!.y+rect!.height)-b!.y)).toBeLessThanOrEqual(3);
   }
  }
 }
});
