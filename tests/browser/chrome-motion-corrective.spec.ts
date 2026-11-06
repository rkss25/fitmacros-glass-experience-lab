import {test,expect} from './support/fixtures';

test('one persistent pill shows the correct actions for each current route',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile navigation controls');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 const nav=page.getByTestId('floating-bottom-nav').filter({visible:true}).last();
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Share'})).toBeVisible();
 await pill.evaluate(node=>node.setAttribute('data-instance-proof','persisted'));
 await nav.getByRole('button',{name:'Insights',exact:true}).click();
 await expect(pill).toHaveAttribute('data-instance-proof','persisted');
 await expect(pill.getByRole('button',{name:'Edit widgets'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Notifications'})).toHaveCount(0);
 await nav.getByRole('button',{name:'Library',exact:true}).click();
 await expect(pill).toHaveAttribute('data-instance-proof','persisted');
 await expect(pill.getByRole('button',{name:'Create in Library'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Share'})).toHaveCount(0);
 await nav.getByRole('button',{name:'Outlook',exact:true}).click();
 await expect(pill).toHaveAttribute('data-instance-proof','persisted');
 await expect(pill.getByRole('button',{name:'Configure Outlook'})).toBeVisible();
 await nav.getByRole('button',{name:'Food Log',exact:true}).click();
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Edit widgets'})).toHaveCount(0);
});
test('fallback four-action header scales the entire shared glass without moving any hitbox',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile fallback glass motion');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 const material=page.getByTestId('header-fallback-material');
 const surface=page.getByTestId('header-capsule-surface');
 const hit= pill.getByRole('button',{name:'Notifications'});
 await expect(pill).toHaveCSS('overflow','visible');
 await expect(page.locator('[data-testid^="header-action-shine-"]')).toHaveCount(0);
 const rest=await material.boundingBox(),restHit=await hit.boundingBox(),surfaceBox=await surface.boundingBox();
 expect(rest).not.toBeNull();
 expect(restHit).not.toBeNull();
 expect(surfaceBox).not.toBeNull();
 expect(Math.abs(rest!.width-surfaceBox!.width)).toBeLessThan(1);
 await page.mouse.move(restHit!.x+restHit!.width/2,restHit!.y+restHit!.height/2);
 await page.mouse.down();
 await expect.poll(async()=> (await material.boundingBox())?.width??0,{timeout:3000})
  .toBeGreaterThan(rest!.width+3);
 const pressed=await material.boundingBox(),pressedHit=await hit.boundingBox();
 expect(pressed!.height).toBeGreaterThan(rest!.height+1);
 expect(Math.abs(pressedHit!.width-restHit!.width)).toBeLessThan(1);
 expect(Math.abs(pressedHit!.x-restHit!.x)).toBeLessThan(1);
 expect(Math.abs(pressedHit!.y-restHit!.y)).toBeLessThan(1);
 await expect(page.locator('[data-testid^="header-action-shine-"]')).toHaveCount(0);
 await page.mouse.up();
});

test('fallback single action uses that same whole-capsule material animation',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile fallback glass motion');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const nav=page.getByTestId('floating-bottom-nav').filter({visible:true}).last();
 await nav.getByRole('button',{name:'Insights',exact:true}).click();
 const pill=page.getByTestId('header-action-pill');
 const material=page.getByTestId('header-fallback-material');
 const hit=pill.getByRole('button',{name:'Edit widgets'});
 await expect(pill).toHaveCSS('overflow','visible');
 const rest=await material.boundingBox(),restHit=await hit.boundingBox();
 expect(rest).not.toBeNull();
 expect(restHit).not.toBeNull();
 await page.mouse.move(restHit!.x+restHit!.width/2,restHit!.y+restHit!.height/2);
 await page.mouse.down();
 await expect.poll(async()=> (await material.boundingBox())?.height??0,{timeout:3000})
  .toBeGreaterThan(rest!.height+2);
 const pressedHit=await hit.boundingBox();
 expect(Math.abs(pressedHit!.width-restHit!.width)).toBeLessThan(1);
 await page.mouse.up();
});
test('top diffusion is absent at rest, gradually appears under scroll, and stays subtle',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile chrome');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const blur=page.getByTestId('top-navigation-blur');
 const scroller=page.getByTestId('screen-scroll');
 await expect(blur).toHaveCount(0);
 await expect(page.getByTestId('bottom-navigation-blur')).toHaveCount(0);
 const pages=page.getByTestId('weekly-date-page');
 await expect(pages).toHaveCount(3);
 for(const panel of await pages.all())expect(await panel.evaluate(el=>getComputedStyle(el).overflow)).toBe('hidden');
 const move=async(y:number)=>scroller.evaluate((el,y)=>{
  el.scrollTop=y;el.dispatchEvent(new Event('scroll',{bubbles:true}));
 },y);
 await move(10);
 await expect(blur).toBeVisible();
 const early=await blur.evaluate(el=>parseFloat(getComputedStyle(el).opacity));
 expect(early).toBeGreaterThan(0);
 expect(early).toBeLessThan(1);
 const optical=blur.getByTestId('top-blur-optical');
 await expect(optical).toHaveCSS('backdrop-filter',/blur\(21px\)/);
 const style=await optical.evaluate(el=>({mask:getComputedStyle(el).maskImage,
  background:getComputedStyle(el).backgroundColor}));
 expect(style.mask).toContain('linear-gradient(');
 expect(style.mask).toContain('rgba(');
 expect(style.background).toBe('rgba(0, 0, 0, 0)');
 await expect(blur.getByTestId('top-blur-strong')).toHaveCount(0);
 await expect(blur.getByTestId('top-blur-medium')).toHaveCount(0);
 const tint=blur.getByTestId('top-blur-tint');
 await expect(tint).toHaveCSS('background-color','rgba(238, 240, 241, 0.94)');
 await move(94);
 const late=await blur.evaluate(el=>parseFloat(getComputedStyle(el).opacity));
 expect(late).toBeGreaterThan(early);
 await expect(page.getByTestId('compact-header-date')).toHaveCount(0);
 await move(180);
 await expect(page.getByTestId('compact-header-date')).toBeVisible();
 await move(0);
 await expect(blur).toHaveCount(0);
 await expect(page.getByTestId('compact-header-date')).toHaveCount(0);
});
test('detail charts render a baseline, with bars anchored to it and dates below it',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-calories').click();
 const chart=page.getByTestId('fixed-trend-chart').filter({visible:true}).last();
 const track=page.getByTestId('metric-period-tabs');
 await expect(track).toHaveCSS('background-color','rgb(251, 252, 253)');
 await expect(track.getByTestId('glass-specular-rim')).toHaveCount(0);
 const selection=page.getByTestId('period-active-selection');
 await expect(selection.getByTestId('glass-specular-rim')).toHaveCount(0);
 await expect(selection).toHaveCSS('backdrop-filter','none');
 const datePeriod=page.getByTestId('insights-period-navigation-pill');
 await expect(datePeriod).toHaveCSS('background-color','rgb(251, 252, 253)');
 await expect(datePeriod.getByTestId('glass-specular-rim')).toHaveCount(0);
 await expect(datePeriod).toHaveCSS('box-shadow',/^(?:none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/);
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
