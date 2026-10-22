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
 await expect(page.getByRole('button',{name:'% Daily Value'})).toBeVisible();
 await page.getByRole('button',{name:'% Calorie Goal'}).click();
 await expect(page.getByText('Minerals')).toBeVisible();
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

test('meal categories keep expand controls and nutrient totals inside both card states',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByRole('button',{name:'Collapse Lunch'})).toBeVisible();
 await page.getByRole('button',{name:'Collapse Lunch'}).click();
 await expect(page.getByRole('button',{name:'Expand Lunch'})).toBeVisible();
 await page.getByRole('button',{name:'Expand Lunch'}).click();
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
test('weekly Food Logs detail places navigation within its chart card and keeps it visible',async({page},testInfo)=>{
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
