import {test,expect} from '@playwright/test';
test('four-tab capsule and separate Plus open/close shared modal',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('floating-bottom-nav')).toBeVisible();
 await page.getByRole('button',{name:'Insights'}).click();
 await expect(page.getByRole('button',{name:'Insights'})).toHaveAttribute('aria-current','page');
 await page.getByRole('button',{name:'Library'}).click();
 await expect(page.getByRole('textbox',{name:'Search library'})).toBeVisible();
 await page.getByRole('button',{name:'Simulator'}).click();
 await expect(page.getByText('Simulator is coming to the Lab')).toBeVisible();
 await page.getByRole('button',{name:'Food Log'}).click();
 await page.getByTestId('today-log-food').click();
 await expect(page.getByRole('button',{name:'Close logging modal'})).toBeVisible();
 await expect(page.getByTestId('floating-bottom-nav').filter({visible:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Close logging modal'}).click();
 await expect(page.getByTestId('floating-bottom-nav')).toBeVisible();
});
test('Food Logs settings pill keeps existing Settings route',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Settings'}).click();
 await expect(page.getByText('DEMO ACCOUNT')).toBeVisible();
});

test('mobile bottom navigation floats over scrolling content with a fading blur, not a solid footer',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','The four-tab capsule is mobile-only');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const blur=page.getByTestId('bottom-navigation-blur');
 const nav=page.getByTestId('floating-bottom-nav');
 const indicator=page.getByTestId('bottom-active-indicator');
 await expect(blur).toBeVisible();
 await expect(nav).toBeVisible();
 await expect(indicator).toBeVisible();
 const reading=await page.evaluate(()=>{
  const scroll=document.querySelector('[data-testid="screen-scroll"]') as HTMLElement|null;
  const blur=document.querySelector('[data-testid="bottom-navigation-blur"]') as HTMLElement|null;
  const indicator=document.querySelector('[data-testid="bottom-active-indicator"]') as HTMLElement|null;
  if(!scroll||!blur||!indicator)return null;
  return {
   scrollBottom:scroll.getBoundingClientRect().bottom,
   blurTop:blur.getBoundingClientRect().top,
   scrollPadding:parseFloat(getComputedStyle(scroll).paddingBottom),
   blurFilter:getComputedStyle(blur.querySelector('[data-testid="bottom-blur-strong"]')!).backdropFilter,
   mask:getComputedStyle(blur.querySelector('[data-testid="bottom-blur-strong"]')!).maskImage,
   indicatorColor:getComputedStyle(indicator.firstElementChild as Element).backgroundColor,
   indicatorBorderWidth:getComputedStyle(indicator.firstElementChild as Element).borderWidth,
   navTop:document.querySelector('[data-testid="floating-bottom-nav"]')!.getBoundingClientRect().top
  };
 });
 expect(reading).not.toBeNull();
 expect(reading!.scrollBottom).toBeGreaterThan(reading!.blurTop);
 expect(reading!.scrollPadding).toBeGreaterThan(100);
 expect(reading!.blurFilter).toContain('blur(');
 expect(reading!.mask).toContain('linear-gradient');
 expect(reading!.indicatorColor).toMatch(/248,\s*255,\s*251,\s*0\.79/);
 expect(reading!.indicatorBorderWidth).toBe('1px');
 expect(Math.abs(reading!.blurTop-reading!.navTop)).toBeLessThanOrEqual(11);
});

test('Food Logs widgets stay flat and date selection remains solid green',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile diary layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const widget=page.getByTestId('metric-daily-calories');
 await expect(widget).toHaveCSS('background-color','rgb(255, 255, 255)');
 await expect(widget).toHaveCSS('box-shadow','none');
 const fill=page.getByTestId('date-selection-fill').nth(1);
 await expect(fill).toHaveCSS('background-color','rgb(22, 163, 74)');
 await expect(fill).toHaveCSS('border-width','0px');
});

test('top actions stay grouped in one shared animated pill',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile header pill layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 await expect(pill).toBeVisible();
 await expect(pill.getByRole('button',{name:'Share'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Settings'})).toBeVisible();
});
