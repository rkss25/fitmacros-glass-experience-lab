import {test,expect} from './support/fixtures';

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
test('calibrated top-only blur fades below header and separate bottom blur is absent',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile chrome');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const data=await page.evaluate(()=>{
  const top=document.querySelector('[data-testid="top-navigation-blur"]') as HTMLElement;
  const selected=document.querySelector('[data-testid="date-selection-fill"]') as HTMLElement;
  const layers=['soft','medium','strong'].map(name=>{
   const el=top.querySelector('[data-testid="top-blur-'+name+'"]') as HTMLElement;
   return {filter:getComputedStyle(el).backdropFilter,mask:getComputedStyle(el).maskImage};
  });
  const tint=top.querySelector('[data-testid="top-blur-tint"]') as HTMLElement;
  return {fadeEnd:top.getBoundingClientRect().bottom,
   selectedStart:selected.getBoundingClientRect().top,layers,
   tint:getComputedStyle(tint).maskImage,
   rootColor:getComputedStyle(top).backgroundColor};
 });
 expect(data.fadeEnd).toBeLessThan(data.selectedStart-5);
 expect(data.selectedStart-data.fadeEnd).toBeLessThan(35);
 expect(data.layers.map(x=>x.filter)).toEqual(['blur(12px)','blur(23px)','blur(38px)']);
 // Computed CSS may omit the default 'to bottom' direction while retaining the gradient.
 expect(data.layers.every(x=>x.mask.startsWith('linear-gradient(')&&x.mask.includes('rgba('))).toBe(true);
 expect(data.tint).toMatch(/^linear-gradient\(/);
 expect(data.tint).toContain('100%');
 expect(data.tint).toContain('rgba(0, 0, 0, 0)');
 expect(data.rootColor).toBe('rgba(0, 0, 0, 0)');
 await expect(page.getByTestId('bottom-navigation-blur')).toHaveCount(0);
 const pages=page.getByTestId('weekly-date-page');
 await expect(pages).toHaveCount(3);
 for(const panel of await pages.all())expect(await panel.evaluate(el=>getComputedStyle(el).overflow)).toBe('hidden');
 const scroller=page.getByTestId('screen-scroll');
 await scroller.evaluate(el=>{el.scrollTop=94;el.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toHaveCount(0);
 await scroller.evaluate(el=>{el.scrollTop=180;el.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(page.getByTestId('compact-header-date')).toBeVisible();
 await scroller.evaluate(el=>{el.scrollTop=0;el.dispatchEvent(new Event('scroll',{bubbles:true}));});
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
