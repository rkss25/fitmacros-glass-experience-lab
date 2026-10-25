import {test,expect} from './support/fixtures';

test('weekly Food Logs detail is fixed and period pill stays outside its chart card',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 const modal=page.getByTestId('week-detail-fixed-modal');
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
 await expect(page.getByRole('button',{name:'Move all Breakfast entries'})).toBeVisible();
 await expect(page.getByTestId('meal-actions-Breakfast').getByText('Copy All')).toBeVisible();
 await expect(page.getByTestId('meal-actions-Breakfast').getByText('Move All')).toBeVisible();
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
 const sheet=page.getByTestId('meal-destination-fixed-modal');
  await expect(sheet).toBeVisible();
 await sheet.getByRole('button',{name:'Previous destination month'}).click();
 const choices=sheet.getByRole('button',{name:/^Copy to \d{4}-\d{2}-\d{2}$/});
 await choices.nth(0).click();
 await choices.nth(1).click();
 await expect(sheet.getByTestId('destination-count')).toContainText('2 dates');
 await sheet.getByRole('button',{name:'Confirm copy'}).click();
 await expect(page.getByText(/copied to 2 dates/)).toBeVisible();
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

test('mobile glass nav and matte period pill keep distinct materials',async({page},info)=>{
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
 await expect(highlighter).toHaveCSS('background-color','rgba(100, 108, 117, 0.24)');
 await page.getByTestId('metric-daily-calories').click();
 const period=page.getByTestId('week-navigation-pill');
 await expect(period).toHaveCSS('border-width','0px');
 await expect(period).toHaveCSS('background-color','rgb(251, 252, 253)');
 await expect(page.getByTestId('week-meal-legend').locator('> *').first()).toHaveCSS('background-color','rgb(251, 252, 253)');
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
 await expect(glass).toHaveCSS('box-shadow',/2[.]5px/);
 await expect(glass.locator(':scope > [data-testid="glass-specular-rim"] path')).toHaveCount(6);
 await expect(glass).toHaveCSS('backdrop-filter',/blur/);
 const cancel=page.getByRole('button',{name:'Cancel deletion'});
 const sameMaterial=await Promise.all([cancel,page.getByRole('button',{name:'Confirm delete'})].map(el=>el.evaluate(node=>getComputedStyle(node).backgroundColor)));
 expect(sameMaterial[0]).toBe(sameMaterial[1]);
 expect(sameMaterial[0]).toBe('rgba(100, 108, 117, 0.24)');
 const rect=await cancel.boundingBox();
 expect(rect).not.toBeNull();
 await page.mouse.move(rect!.x+rect!.width/2,rect!.y+rect!.height/2);
 await page.mouse.down();
 await expect(cancel).toHaveCSS('background-color','rgba(232, 236, 239, 0.88)');
 await page.mouse.up();
 await expect(page.getByTestId('meal-delete-floating')).not.toBeVisible();
 await expect(page.getByTestId('meal-summary-Breakfast')).not.toContainText('0 Entries');
});

test('floating confirmations never dim the underlying page',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Delete all Breakfast entries'}).click();
 await expect(page.getByTestId('meal-delete-floating')).toBeVisible();
 const outside=page.getByTestId('floating-outside-dismiss').last();
 await expect(outside).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await page.getByRole('button',{name:'Cancel deletion'}).click();
 await expect(page.getByTestId('meal-summary-Breakfast')).not.toContainText('0 Entries');
});
test('anchored More Actions clears floating navigation and viewport edges',async({page},info)=>{
 test.skip(info.project.name!=='mobile','Bottom nav geometry is mobile');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const screen=page.getByTestId('screen-scroll');
 await screen.evaluate(node=>{node.scrollTop=node.scrollHeight;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 const popup=page.getByTestId('meal-actions-Breakfast');
 await expect(popup).toBeVisible();
 const m=await popup.boundingBox(),nav=await page.getByTestId('floating-bottom-nav').boundingBox();
 expect(m&&nav).toBeTruthy();
 expect(m!.y+m!.height).toBeLessThan(nav!.y-4);
 expect(m!.x).toBeGreaterThanOrEqual(8);
 expect(m!.x+m!.width).toBeLessThanOrEqual(page.viewportSize()!.width-8);
});
test('fixed backdrop is already dim when only the sheet is entering',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Nutrient Totals'}).click();
 const backdrop=page.getByTestId('fixed-modal-backdrop');
 await expect(backdrop).toHaveCSS('background-color','rgba(18, 25, 21, 0.28)');
 await expect(page.getByTestId('nutrient-totals-fixed-modal')).toBeVisible();
 await expect(page.getByRole('button',{name:'Share Nutrient Totals'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Save changes'})).toHaveCount(0);
});

test('Move All lets an existing meal snapshot change category without recomputing nutrients',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Move all Breakfast entries'}).click();
 const move=page.getByTestId('meal-move-dialog');
 await expect(move).toBeVisible();
 await move.getByRole('button',{name:'Move to Lunch'}).click();
 await move.getByRole('button',{name:'Confirm move'}).click();
 await expect(page.getByTestId('meal-summary-Breakfast')).toContainText('0 Entries');
 await expect(page.getByTestId('meal-summary-Lunch')).toContainText('Entries');
 await expect(page.getByRole('button',{name:'Edit Banana'})).toBeVisible();
});
