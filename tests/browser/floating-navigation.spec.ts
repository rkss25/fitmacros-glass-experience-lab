import {test,expect} from './support/fixtures';
test('unified five-item capsule and in-bar Plus open/close shared modal',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Only mobile has a capsule; desktop has a sidebar test');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('floating-bottom-nav')).toBeVisible();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await expect(page.getByRole('button',{name:'Insights',exact:true})).toHaveAttribute('aria-current','page');
 await expect(page.getByRole('button',{name:'Insights',exact:true}).getByText('Insights')).toHaveCSS('color','rgb(0, 122, 255)');
 await page.getByRole('button',{name:'Library',exact:true}).click();
 await expect(page.getByTestId('personal-library-foods')).toBeVisible();
 await page.getByRole('button',{name:'Outlook',exact:true}).click();
 await expect(page.getByText('SIMULATION OUTLOOK')).toBeVisible();
 await page.getByRole('button',{name:'Logs',exact:true}).click();
 await page.getByRole('button',{name:'Log food',exact:true}).click();
 await expect(page.getByRole('button',{name:'Cancel changes'})).toBeVisible();
 await expect(page.getByTestId('floating-bottom-nav').filter({visible:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Cancel changes'}).click();
 await expect(page.getByTestId('floating-bottom-nav')).toBeVisible();
});
test('Logs Settings shortcut opens former More destinations',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Logs',exact:true}).click();
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 await page.getByRole('button',{name:'Open Demo Tools'}).click();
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

test('Food Logs widgets stay flat and date selection becomes system blue',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile diary layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const widget=page.getByTestId('metric-daily-calories');
 await expect(widget).toHaveCSS('background-color','rgb(251, 252, 253)');
 await expect(widget).toHaveCSS('box-shadow',/^(?:none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/);
 const fill=page.getByTestId('date-selection-fill').nth(1);
 await expect(fill).toHaveCSS('background-color','rgb(0, 122, 255)');
 await expect(fill).toHaveCSS('border-width','0px');
});

test('top actions stay grouped in one shared animated pill',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile header pill layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 await expect(pill).toBeVisible();
 await expect(pill.getByRole('button',{name:'Share'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Notifications'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'More actions'})).toBeVisible();
 await expect(pill.getByRole('button',{name:'Settings'})).toBeVisible();
});

test('desktop sidebar navigates and opens real logging',async({page},info)=>{
 test.skip(info.project.name!=='desktop','Desktop navigation');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await expect(page.getByTestId('metric-insights-calories')).toBeVisible();
 await page.getByRole('button',{name:'Library',exact:true}).click();
 await expect(page.getByTestId('personal-library-foods')).toBeVisible();
 await page.getByRole('button',{name:'Logs',exact:true}).click();
 await page.getByRole('button',{name:'Log food',exact:true}).click();
 await expect(page.getByTestId('logging-fixed-modal')).toBeVisible();
});

test('shared hairline rims and centered halo reach bottom nav, selection and action pill',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile chrome geometry');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const capsule=page.getByTestId('floating-bottom-nav').locator('xpath=..');
 await expect(capsule).toHaveCSS('box-shadow',/2[.]5px/);
 await expect(capsule.locator(':scope > [data-testid="glass-specular-rim"] path')).toHaveCount(6);
 const selected=page.getByTestId('bottom-indicator-glass');
 await expect(selected.getByTestId('glass-specular-rim')).toHaveCount(0);
 await expect(selected).toHaveCSS('box-shadow',/^(?:none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/);
 const header=page.getByTestId('header-action-pill');
 await expect(header).toHaveCSS('box-shadow',/2[.]5px/);
 await expect(header.getByTestId('glass-specular-rim').locator('path')).toHaveCount(6);
 await expect(page.getByTestId('metric-daily-calories').getByTestId('glass-specular-rim')).toHaveCount(0);
});
