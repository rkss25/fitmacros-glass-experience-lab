import {test,expect,navigate} from './support/fixtures';

/** Real interaction assertions: colors/transforms are sampled while the pointer is held. */
async function hold(page:import('@playwright/test').Page,button:import('@playwright/test').Locator){
 const rect=await button.boundingBox();expect(rect).toBeTruthy();
 await page.mouse.move(rect!.x+rect!.width/2,rect!.y+rect!.height/2);
 await page.mouse.down();await page.waitForTimeout(130);
}
test('dropdown darkens a single option plane and selected state survives reopening',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Nutrient Totals'}).click();
 const trigger=page.getByTestId('nutrient-percentage-mode');
 await trigger.click();
 const option=page.getByRole('button',{name:'Choose % Calorie Goal'});
 await expect(option).toBeVisible();
 const rest=await option.evaluate(e=>getComputedStyle(e).backgroundColor);
 await hold(page,option);
 const down=await option.evaluate(e=>getComputedStyle(e).backgroundColor);
 expect(down).not.toBe(rest);
 // Only the option itself paints; the label never paints a second press rectangle.
 expect(await option.evaluate(e=>[...e.children].some(c=>getComputedStyle(c).backgroundColor!=='rgba(0, 0, 0, 0)'))).toBe(false);
 await page.mouse.up();
 await expect(trigger).toContainText('% Calorie Goal');
 await trigger.click();
 const selected=page.getByRole('button',{name:'Choose % Calorie Goal'});
 await expect(selected).toHaveAttribute('aria-selected','true');
 const selectedRest=await selected.evaluate(e=>getComputedStyle(e).backgroundColor);
 await hold(page,selected);
 const selectedPressed=await selected.evaluate(e=>getComputedStyle(e).backgroundColor);
 expect(selectedPressed).toBe(selectedRest);
 await page.mouse.up();
 await expect(trigger).toContainText('% Calorie Goal');
 await trigger.click();
 const reopened=page.getByRole('button',{name:'Choose % Calorie Goal'});
 await expect(reopened).toHaveCSS('background-color','rgb(224, 226, 229)');
});
test('More action rows darken locally without a nested pressed fill',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 const option=page.getByTestId('more-appearance');
 await expect(option).toBeVisible();
 const before=await option.evaluate(e=>getComputedStyle(e).backgroundColor);
 await hold(page,option);
 const during=await option.evaluate(e=>getComputedStyle(e).backgroundColor);
 expect(during).not.toBe(before);
 await page.mouse.up();
 await expect(page.getByRole('heading',{name:'Appearance'})).toBeVisible();
});
test('Widget Manager uses rounded moving-row highlight and rapid icon actions preserve order',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await navigate(page,'Insights');
 await page.getByTestId('insights-section-edit').click();
 const down=page.getByRole('button',{name:'Move Protein down'});
 await expect(down).toBeVisible();
 const row=down.locator('..');
 await expect(row).toHaveCSS('border-radius','12px');
 // The moving row MUST cover the displaced row's text, not let labels ghost through.
 await expect(row).toHaveCSS('background-color',/^rgb\(/);
 await down.click();await down.click();
 await expect(page.getByRole('button',{name:'Move Protein up'})).toBeVisible();
 // Multiple clicks must leave a rendered row, not a stranded translated ghost.
 await expect.poll(()=>row.evaluate(el=>Math.abs(new DOMMatrix(getComputedStyle(el).transform).m42))).toBeLessThan(0.5);
 await page.getByRole('button',{name:'Expand Carbohydrates'}).count().then(async n=>{
  if(n)await page.getByRole('button',{name:'Expand Carbohydrates'}).click();
 });
 await page.getByRole('button',{name:'Remove Protein'}).click();
 await expect(page.getByRole('button',{name:'Move Protein down'})).toHaveCount(0);
});
test('glass illuminates rather than painting gray and standalone icons visibly grow',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const ellipsis=page.getByTestId('meal-ellipsis-Breakfast');
 await hold(page,ellipsis);
 const glyphScale=await ellipsis.locator('div').first().evaluate(e=>new DOMMatrix(getComputedStyle(e).transform).a);
 expect(glyphScale).toBeGreaterThan(1.1);
 await page.mouse.up();
 await page.getByTestId('floating-outside-dismiss').click({position:{x:8,y:8}});
 await page.getByRole('button',{name:'Edit daily goals'}).click();
 const glass=page.getByRole('button',{name:'Cancel changes'});
 await hold(page,glass);
 const luminous=await glass.evaluate(e=>[...e.querySelectorAll('*')].some(node=>{
  const style=getComputedStyle(node);
  return style.backgroundColor==='rgba(255, 255, 255, 0.42)' && Number(style.opacity)>0;
 }));
 expect(luminous).toBe(true);
 await page.mouse.up();
});

test('recorded Copy Breakfast multi-select holds the same matte shade until deselected',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Copy All'}).click();
 await page.getByTestId('destination-meal-picker').click();
 const breakfast=page.getByTestId('destination-meal-Breakfast');
 const lunch=page.getByTestId('destination-meal-Lunch');
 await expect(breakfast).toHaveAttribute('aria-selected','true');
 await expect(breakfast).toHaveCSS('background-color','rgb(224, 226, 229)');
 await hold(page,breakfast);
 const pressed=await breakfast.evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(pressed).toBe('rgb(224, 226, 229)');
 await page.mouse.up();
 await expect(breakfast).toHaveAttribute('aria-selected','false');
 await expect.poll(()=>breakfast.evaluate(el=>getComputedStyle(el).backgroundColor))
  .toBe('rgba(0, 0, 0, 0)');
 await lunch.click();
 await expect(lunch).toHaveAttribute('aria-selected','true');
 await expect.poll(()=>lunch.evaluate(el=>getComputedStyle(el).backgroundColor))
  .toBe('rgb(224, 226, 229)');
 await expect(page.getByTestId('destination-meal-picker')).toContainText('Lunch');
 await lunch.click();
 await expect(lunch).toHaveAttribute('aria-selected','false');
 await expect(lunch).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await expect(page.getByTestId('destination-meal-picker')).toContainText('Choose Meals');
});

test('More row gets the canonical widget dwell before navigating',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Settings',exact:true}).click();
 const more=page.getByTestId('more-fixed-modal'),row=page.getByTestId('more-appearance');
 await expect(row).toBeVisible();
 const rect=await row.boundingBox();expect(rect).toBeTruthy();
 await page.mouse.move(rect!.x+rect!.width/2,rect!.y+rect!.height/2);
 await page.mouse.down();await page.mouse.up();
 // Quick taps retain the same shared 150ms dwell as widgets before dismissal.
 await page.waitForTimeout(45);
 await expect(more).toBeVisible();
 const color=await row.evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(color).not.toBe('rgba(0, 0, 0, 0)');
 await expect(page.getByRole('heading',{name:'Appearance'})).toBeVisible();
});

test('header glass returns to rest even before More or Notifications dismisses',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const pill=page.getByTestId('header-action-pill');
 const rest=async()=>Math.abs((await pill.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a))-1);
 await pill.getByRole('button',{name:'Settings',exact:true}).click();
 await expect(page.getByTestId('more-fixed-modal')).toBeVisible();
 await expect.poll(()=>pill.getByTestId('header-action-shine-settings').count()).toBe(0);
 await expect.poll(rest).toBeLessThan(0.02);
 await page.getByRole('button',{name:'Cancel changes'}).click();
 await expect(page.getByTestId('more-fixed-modal')).toBeHidden();
 await pill.getByRole('button',{name:'Notifications',exact:true}).click();
 await expect(page.getByTestId('notifications-fixed-modal')).toBeVisible();
 await expect.poll(()=>pill.getByTestId('header-action-shine-notifications').count()).toBe(0);
 await expect.poll(rest).toBeLessThan(0.02);
});

test('Move choice uses a single 150ms tap, then closes; Copy selection stays until toggled',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Move All'}).click();
 await page.getByTestId('destination-meal-picker').click();
 const picker=page.getByTestId('destination-meal-floating-picker');
 const dinner=page.getByTestId('destination-meal-Dinner');
 await expect(dinner).toBeVisible();
 const box=await dinner.boundingBox();expect(box).toBeTruthy();
 await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
 await page.mouse.down();await page.mouse.up();
 await page.waitForTimeout(55);
 await expect(dinner).toBeVisible(); // must not close before perceptible feedback
 await expect(picker).toBeVisible();
 const pressedFill=await dinner.evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(pressedFill).not.toBe('rgba(0, 0, 0, 0)');
 await expect(picker).toBeHidden();
 await expect(page.getByTestId('destination-meal-picker')).toContainText('Dinner');
});

test('Safari-native tap highlight is suppressed only on opt-in matte feedback controls',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 const item=page.getByRole('button',{name:'Copy All'});
 await expect(item).toBeVisible();
 const native=await item.evaluate(el=>getComputedStyle(el).getPropertyValue('-webkit-tap-highlight-color'));
 expect(native).toBe('rgba(0, 0, 0, 0)');
});
