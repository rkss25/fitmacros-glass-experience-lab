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

test('bottom nav floats with no separate blur; selected capsule stays silver-gray and sharp',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile floating nav');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('bottom-navigation-blur')).toHaveCount(0);
 await expect(page.getByTestId('bottom-blur-strong')).toHaveCount(0);
 const nav=page.getByTestId('floating-bottom-nav');
 const indicator=page.getByTestId('bottom-active-indicator');
 await expect(nav).toBeVisible();
 await expect(indicator).toBeVisible();
 const actual=await page.evaluate(()=>{
  const scroll=document.querySelector('[data-testid="screen-scroll"]') as HTMLElement;
  const nav=document.querySelector('[data-testid="floating-bottom-nav"]') as HTMLElement;
  const glass=document.querySelector('[data-testid="bottom-indicator-glass"]') as HTMLElement;
  return {scrollBottom:scroll.getBoundingClientRect().bottom,
   navTop:nav.getBoundingClientRect().top,
   scrollPadding:parseFloat(getComputedStyle(scroll.firstElementChild as HTMLElement).paddingBottom),
   fill:getComputedStyle(glass).backgroundColor,border:getComputedStyle(glass).borderWidth,
   filter:getComputedStyle(nav.parentElement as HTMLElement).backdropFilter};
 });
 expect(actual.scrollBottom).toBeGreaterThan(actual.navTop);
 expect(actual.scrollPadding).toBeGreaterThan(100);
 expect(actual.fill).toMatch(/157,\s*162,\s*171,\s*0\.19/);
 expect(actual.border).toBe('0px');
 expect(actual.filter).toContain('blur(');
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
