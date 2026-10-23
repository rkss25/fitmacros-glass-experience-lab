import {test,expect} from './support/fixtures';
test('compact food diary has centered date timeline, editable goals and category cards',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('daily-date-carousel')).toBeVisible();
 await expect(page.getByTestId('metric-daily-calories')).toBeVisible();
 await expect(page.getByRole('button',{name:'Collapse Breakfast'})).toBeVisible();
 await page.getByRole('button',{name:'Edit daily goals'}).click();
 await expect(page.getByRole('button',{name:'Save changes'})).toBeVisible();
 await expect(page.getByTestId('metric-daily-streak')).toHaveCount(0);
 await expect(page.getByTestId('metric-daily-combined_macros')).toHaveCount(0);
 await page.getByRole('button',{name:'Expand Carbs'}).click();
 await page.getByRole('button',{name:'Add Fiber'}).click();
 await page.getByRole('button',{name:'Save changes'}).click();
 await expect(page.getByTestId('metric-daily-fiber')).toBeVisible();
 await page.getByRole('button',{name:'Collapse Breakfast'}).click();
 await expect(page.getByRole('button',{name:'Expand Breakfast'})).toBeVisible();
 await page.getByRole('button',{name:'Expand Breakfast'}).click();
 await expect(page.getByTestId('meal-nutrients-Breakfast')).toBeVisible();
});
test('meal-specific Plus opens focused logging and preserves confirmation meal category',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Add food to Lunch'}).click();
 await expect(page.getByTestId('logging-fixed-modal')).toBeVisible();
 await expect(page.getByTestId('floating-bottom-nav').filter({visible:true})).toHaveCount(0);
 await page.getByRole('textbox',{name:'Search or Ask food'}).fill('almonds');
 await page.getByRole('button',{name:/^Choose Almonds/}).first().click();
 await expect(page.getByRole('button',{name:'Choose Lunch'})).toBeVisible();
 await page.getByRole('button',{name:'Confirm food log'}).click();
 await expect(page.getByRole('button',{name:'Edit Almonds'})).toBeVisible();
});
test('weekly stacked source chart and 37-nutrient totals modal open from diary',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 await expect(page.getByRole('button',{name:'Previous week'})).toBeVisible();
 await page.getByTestId('floating-outside-dismiss').click({position:{x:8,y:8}});
 await page.getByRole('button',{name:'Nutrient Totals'}).click();
 await expect(page.getByTestId('nutrient-totals-fixed-modal')).toBeVisible();
 await expect(page.getByRole('button',{name:'Share Nutrient Totals'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Save changes'})).toHaveCount(0);
 await page.getByTestId('nutrient-percentage-mode').click();
 await page.getByRole('button',{name:'Choose % Calorie Goal'}).click();
 await expect(page.getByRole('button',{name:'Expand Minerals'})).toBeVisible();
});

test('compact date appears only after weekly navigation leaves, and reverses on scroll up',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const headerDate=page.getByTestId('compact-header-date');
 await expect(headerDate).toHaveCount(0);
 const scroller=page.getByTestId('screen-scroll');
 await scroller.evaluate((node)=>{node.scrollTop=185;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(headerDate).toBeVisible();
 // The calendar is naturally scrolling behind the strong blur, not artificially faded.
 await expect(page.getByTestId('daily-date-carousel')).toHaveCSS('opacity','1');
 await scroller.evaluate((node)=>{node.scrollTop=0;node.dispatchEvent(new Event('scroll',{bubbles:true}));});
 await expect(headerDate).toHaveCount(0);
 await expect(page.getByTestId('daily-date-carousel')).toBeVisible();
});

test('Food Logs manager locks Calories first and retains informative collapsed wrappers',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Edit daily goals'}).click();
 await expect(page.getByRole('button',{name:'Remove Calories'})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Move Calories up'})).toHaveCount(0);
 await page.getByRole('button',{name:'Collapse Active Metrics'}).click();
 const summary=page.getByTestId('widget-group-summary').first();
 await expect(summary).toContainText('widgets');
 await expect(summary).toContainText('Calories');
 await page.getByRole('button',{name:'Expand Active Metrics'}).click();
 await page.getByRole('button',{name:'Expand Carbs'}).click();
 await page.getByRole('button',{name:'Collapse Carbs'}).click();
 await expect(page.getByTestId('widget-group-summary').filter({hasText:'Fiber'})).toHaveCount(1);
 await page.getByRole('button',{name:'Save changes'}).click();
 await expect(page.getByTestId('metric-daily-calories')).toBeVisible();
});

test('empty meals hide chevrons while keeping totals and Add Food',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByRole('button',{name:'Collapse Lunch'})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Expand Lunch'})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Add food to Lunch'})).toContainText('Add Food');
 const total=page.getByTestId('meal-nutrients-Breakfast');
 await expect(total).toBeVisible();
 await page.getByRole('button',{name:'Collapse Breakfast'}).click();
 await expect(total).toBeVisible();
 await page.getByRole('button',{name:'Expand Breakfast'}).click();
 await expect(total).toBeVisible();
});

test('meal summary remains stable while list content expands and collapses',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const summary=page.getByTestId('meal-summary-Breakfast');
 await expect(summary.getByText('Total')).toBeVisible();
 await expect(summary.getByText(/Entries/)).toBeVisible();
 const before=await summary.boundingBox();
 await page.getByRole('button',{name:'Collapse Breakfast'}).click();
 await expect(summary.getByText('Total')).toBeVisible();
 await expect(summary.getByText(/Entries/)).toBeVisible();
 const after=await summary.boundingBox();
 expect(Math.abs((before?.height??0)-(after?.height??0))).toBeLessThan(3);
 await page.getByRole('button',{name:'Expand Breakfast'}).click();
 await expect(page.getByTestId('meal-nutrients-Breakfast')).toBeVisible();
});

test('expanded meal Entries gets a balanced divider and Food Logs actions are 16pt',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const divider=page.getByTestId('entries-divider-Breakfast');
 await expect(divider).toBeVisible();
 await expect(page.getByTestId('entries-divider-left-Breakfast')).toBeVisible();
 await expect(page.getByTestId('entries-divider-right-Breakfast')).toBeVisible();
 await expect(page.getByRole('button',{name:'Edit daily goals'}).getByText('Edit')).toHaveCSS('font-size','16px');
 await expect(page.getByRole('button',{name:'Add food to Breakfast'}).getByText('Add Food')).toHaveCSS('font-size','16px');
 await expect(page.getByRole('button',{name:'Nutrient Totals'}).getByText('Nutrient Totals')).toHaveCSS('font-size','16px');
});
test('weekly Food Logs detail keeps a four-part stacked chart, common axis and borderless navigation pill',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-protein').click();
 await expect(page.getByTestId('week-meal-legend')).toBeVisible();
 await expect(page.getByTestId('week-consumed-goal')).toContainText(' / ');
 const chart=page.getByTestId('fixed-trend-chart').last();
 await expect(chart.getByTestId('chart-y-axis-tick')).toHaveCount(4);
 await expect(chart.getByTestId('chart-x-axis-baseline')).toBeVisible();
 const pill=page.getByTestId('week-navigation-pill');
 await expect(pill).toBeVisible();
 await expect(pill).toHaveCSS('border-width','0px');
 const before=await pill.innerText();
 await pill.getByRole('button',{name:'Previous week'}).click();
 await expect(pill).not.toContainText(before);
});

test('food deletion confirmation is compact and uses the logged day as Oct 22, 2026',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.goto('/today?day=2026-10-22');
 await page.getByRole('button',{name:'Delete Egg, whole'}).first().click();
 await expect(page.getByText('Egg, whole will be removed from Oct 22, 2026.')).toBeVisible();
 await expect(page.getByRole('button',{name:'Cancel deletion'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Confirm delete'})).toBeVisible();
 await page.getByRole('button',{name:'Cancel deletion'}).click();
 await expect(page.getByRole('button',{name:'Edit Egg, whole'})).toBeVisible();
});
test('weekly Food Logs detail places navigation outside chart card and keeps it visible',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile sheet viewport');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 const pill=page.getByTestId('week-navigation-pill');
 await expect(pill).toBeVisible();
 const box=await pill.boundingBox();
 expect(box).toBeTruthy();
 expect(box!.y+box!.height).toBeLessThanOrEqual(page.viewportSize()!.height-8);
 const initial=await pill.innerText();
 await page.getByRole('button',{name:'Previous week'}).click();
 await expect(pill).not.toContainText(initial);
 await page.getByRole('button',{name:'Next week'}).click();
 await expect(pill).toContainText(initial);
});

test('Food Details edits a logged snapshot in place with one Check save and date relocation',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 const food=page.getByRole('button',{name:'Edit Banana'});
 const name=await food.getAttribute('aria-label');
 await food.click();
 const sheet=page.getByTestId('food-details-fixed-modal');
 await expect(sheet).toBeVisible();
 await expect(sheet.getByText('Food Details')).toBeVisible();
 await expect(sheet.getByRole('button',{name:'Save changes'})).toBeVisible();
 await expect(sheet.getByRole('button',{name:'Delete'})).toHaveCount(0);
 await expect(sheet.getByRole('button',{name:'Edit serving'})).toHaveCount(0);
 await expect(sheet.getByTestId('food-details-mode-quantity')).toHaveAttribute('aria-selected','true');
 await sheet.getByTestId('food-details-mode-weight').click();
 await sheet.getByTestId('food-details-amount').fill('126');
 await sheet.getByTestId('food-details-mode-quantity').click();
 await expect(sheet.getByTestId('food-details-amount')).toHaveValue('1.26');
 await expect(sheet.getByTestId('food-details-equivalent')).toHaveText('126 g');
 await sheet.getByTestId('food-details-meal').click();
 await page.getByRole('button',{name:'Choose Lunch'}).click();
 await sheet.getByTestId('food-details-date').click();
 const day=new Date();
 day.setDate(day.getDate()-1);
 const previous=day.toISOString().slice(0,10);
 await page.getByTestId('pick-date-'+previous).click();
 await sheet.getByRole('button',{name:'Save changes'}).click();
 await expect(sheet).toHaveCount(0);
 await page.goto('/today?day='+previous);
 await expect(page.getByRole('button',{name:name??''}).filter({hasText:'126 g'})).toBeVisible();
 await expect(page.getByTestId('meal-summary-Lunch')).toContainText('Entry');
});
test('Food Details dirty cancellation does not discard until explicitly confirmed',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Edit Banana'}).click();
 const sheet=page.getByTestId('food-details-fixed-modal');
 await sheet.getByTestId('food-details-amount').fill('1.5');
 await sheet.getByRole('button',{name:'Cancel changes'}).click();
 await expect(page.getByText('Discard changes?')).toBeVisible();
 await page.getByRole('button',{name:'Keep Editing'}).click();
 await expect(sheet).toBeVisible();
 await expect(sheet.getByTestId('food-details-amount')).toHaveValue('1.5');
});
