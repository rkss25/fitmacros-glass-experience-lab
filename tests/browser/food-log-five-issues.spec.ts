import {test,expect} from './support/fixtures';

test('weekly Food Logs detail is compact without an inner scroller and period pill sits outside chart card',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 const modal=page.getByTestId('week-detail-floating');
 await expect(modal).toBeVisible();
 await expect(modal.getByTestId('week-navigation-pill')).toBeVisible();
 const card=modal.getByTestId('week-chart-card');
 await expect(card).toBeVisible();
 await expect(card.getByTestId('week-navigation-pill')).toHaveCount(0);
 await expect(modal.getByTestId('week-navigation-pill')).toBeVisible();
 await expect(card.getByTestId('chart-goal-line')).toBeVisible();
 await expect(modal.getByTestId('week-meal-legend').locator('> *')).toHaveCount(4);
});

test('meal ellipsis offers copy and confirmed Delete All, with compact dialog',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await expect(page.getByRole('button',{name:'Copy Breakfast entries'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Delete all Breakfast entries'})).toBeVisible();
 await page.getByRole('button',{name:'Delete all Breakfast entries'}).click();
 await expect(page.getByTestId('meal-delete-floating')).toBeVisible();
 await page.getByRole('button',{name:'Cancel deletion'}).click();
 await expect(page.getByTestId('meal-summary-Breakfast')).not.toContainText('0 Entries');
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Delete all Breakfast entries'}).click();
 await page.getByRole('button',{name:'Confirm delete'}).click();
 await expect(page.getByTestId('meal-summary-Breakfast')).toContainText('0 Entries');
});

test('meal Copy offers multi-date selection and preserves the originals',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Copy Breakfast entries'}).click();
 await expect(page.getByText(/originals stay unchanged/)).toBeVisible();
 await page.getByRole('button',{name:'Previous copy week'}).click();
 const choices=page.getByRole('button',{name:/^Copy to \d{4}-\d{2}-\d{2}$/});
 await choices.nth(0).click();
 await choices.nth(1).click();
 await expect(page.getByText('2 dates selected')).toBeVisible();
 await page.getByRole('button',{name:'Copy selected meal entries'}).click();
 await expect(page.getByText(/copied to 2 days/)).toBeVisible();
 await expect(page.getByTestId('meal-summary-Breakfast')).not.toContainText('0 Entries');
});


test('meal more action is inside Total header and Entries divider has equal uninterrupted halves',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const summary=page.getByTestId('meal-summary-Breakfast');
 const more=page.getByTestId('meal-ellipsis-Breakfast');
 await expect(summary.locator('[data-testid="meal-ellipsis-Breakfast"]')).toBeVisible();
 const divider=page.getByTestId('entries-divider-Breakfast');
 await expect(divider.getByRole('button')).toHaveCount(0);
 const halves=page.locator('[data-testid="entries-divider-left-Breakfast"], [data-testid="entries-divider-right-Breakfast"]');
 await expect(halves).toHaveCount(2);
 const sizes=await halves.evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().width));
 expect(Math.abs(sizes[0]!-sizes[1]!)).toBeLessThanOrEqual(2);
 const position=await page.evaluate(()=>{
  const btn=document.querySelector('[data-testid="meal-ellipsis-Breakfast"]')!;
  const total=document.querySelector('[data-testid="meal-summary-Breakfast"]')!;
  const line=document.querySelector('[data-testid="entries-divider-Breakfast"]')!;
  return {button:btn.getBoundingClientRect(),summary:total.getBoundingClientRect(),divider:line.getBoundingClientRect()};
 });
 expect(position.button.top).toBeLessThan(position.divider.top);
 expect(position.button.right).toBeLessThanOrEqual(position.summary.right+4);
 await more.click();
 await expect(page.getByTestId('meal-actions-Breakfast')).toBeVisible();
});

test('mobile navigation and period pills use distinct bright floating glass surfaces',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Floating bottom navigation exists on mobile only');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const nav=page.getByTestId('floating-bottom-nav');
 const capsule=nav.locator('xpath=..');
 const surface=await capsule.evaluate(el=>({background:getComputedStyle(el).backgroundColor,
  border:getComputedStyle(el).borderWidth,filter:getComputedStyle(el).backdropFilter}));
 expect(surface.background).toContain('255');
 expect(surface.border).toBe('0px');
 expect(surface.filter).toContain('blur(');
 const highlighter=page.getByTestId('bottom-indicator-glass');
 await expect(highlighter).toHaveCSS('border-width','0px');
 await expect(highlighter).toHaveCSS('background-color','rgba(157, 162, 171, 0.19)');
 await page.getByTestId('metric-daily-calories').click();
 const period=page.getByTestId('week-navigation-pill').locator('xpath=..');
 await expect(period).toHaveCSS('border-width','0px');
 await expect(page.getByTestId('week-meal-legend').locator('> *').first()).toHaveCSS('background-color','rgb(255, 255, 255)');
});


test('active nav label and icon have no glow or text-shadow',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Mobile floating navigation');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const logs=page.getByTestId('floating-bottom-nav').getByRole('button',{name:'Food Log'});
 const shadow=await logs.evaluate(el=>{
  const label=el.querySelector('[dir="auto"]')??el.querySelector('span');
  const svg=el.querySelector('svg');
  return {label:label?getComputedStyle(label).textShadow:'none',
   icon:svg?getComputedStyle(svg).filter:'none'};
 });
 expect(shadow.label).toBe('none');
 expect(shadow.icon).toBe('none');
});

test('compact delete confirmation uses frosted popup, solid semantic actions, no rings',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Delete all Breakfast entries'}).click();
 const glass=page.getByTestId('meal-delete-floating-glass');
 await expect(glass).toHaveCSS('border-width','0px');
 await expect(glass).toHaveCSS('box-shadow',/^(?:none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/);
 await expect(glass).toHaveCSS('backdrop-filter',/blur/);
 const cancel=page.getByRole('button',{name:'Cancel deletion'});
 await expect(cancel).toHaveCSS('background-color','rgb(233, 234, 236)');
 await cancel.click();
 await expect(page.getByTestId('meal-summary-Breakfast')).not.toContainText('0 Entries');
});
