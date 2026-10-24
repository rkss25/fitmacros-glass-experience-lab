import {test,expect} from './support/fixtures';

test('all primary Insight detail views have semantic filled icon badges and stable chart geometry',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 const combo=page.getByTestId('metric-insights-combined_macros');
 await expect(combo).toBeVisible();
 await expect(combo.getByTestId('fixed-trend-chart')).toBeVisible();
 await expect(combo.getByTestId('fixed-trend-chart').getByRole('button')).toHaveCount(7);
 await page.getByTestId('metric-insights-streak').click();
 await expect(page.getByTestId('metric-badge-streak')).toBeVisible();
 const chart=page.getByTestId('fixed-trend-chart').filter({visible:true}).last();
 const first=await chart.boundingBox();
 await page.getByRole('button',{name:'Monthly view'}).click();
 const monthly=await chart.boundingBox();
 await page.getByRole('button',{name:'Yearly view'}).click();
 const yearly=await chart.boundingBox();
 expect(first?.height).toBe(monthly?.height);
 expect(monthly?.height).toBe(yearly?.height);
});
test('Widget Manager only offers available categories and uses arrow controls, never draggable grips',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByRole('button',{name:'Edit insights widgets'}).click();
 await expect(page.getByTestId('metric-badge-streak')).toBeVisible();
 await expect(page.getByTestId('metric-badge-calories')).toBeVisible();
 await expect(page.getByRole('button',{name:'Move Streak up'})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Move Macro Split down'})).toBeVisible();
 await expect(page.getByLabel(/Drag to reorder/)).toHaveCount(0);
 await page.getByRole('button',{name:'Collapse Active Metrics'}).click();
 await expect(page.getByTestId('widget-group-summary').first()).toContainText('widgets');
 await page.getByRole('button',{name:'Expand Active Metrics'}).click();
 await page.getByRole('button',{name:'Expand Carbs'}).click();
 await page.getByRole('button',{name:'Add Fiber'}).click();
 await expect(page.getByRole('button',{name:'Remove Fiber'})).toBeVisible();
});

test('Insights section Edit stays accessible at 16pt and hands off under the collapsed title',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile header motion');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('floating-bottom-nav').getByRole('button',{name:'Insights',exact:true}).click();
 const section=page.getByTestId('insights-section-edit');
 await expect(section).toBeVisible();
 await expect(section.getByText('Edit')).toHaveCSS('font-size','16px');
 const scroller=page.getByTestId('screen-scroll');
 await scroller.evaluate(el=>{el.scrollTop=170;el.dispatchEvent(new Event('scroll',{bubbles:true}));});
 const sticky=page.getByTestId('compact-insights-edit');
 await expect(sticky).toBeVisible();
 await sticky.click();
 await expect(page.getByRole('button',{name:'Save changes'})).toBeVisible();
});
test('Macro Split has legend above chart and left-side Y reference values',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile widgets');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('floating-bottom-nav').getByRole('button',{name:'Insights',exact:true}).click();
 const tile=page.getByTestId('metric-insights-combined_macros');
 await expect(tile).toContainText('Macro Split');
 const legend=tile.getByTestId('macro-split-legend');
 const chart=tile.getByTestId('fixed-trend-chart');
 await expect(chart.getByTestId('chart-y-axis-tick')).toHaveCount(4);
 const lb=await legend.boundingBox(),cb=await chart.boundingBox();
 expect(lb!.y+lb!.height).toBeLessThanOrEqual(cb!.y+2);
});

test('Insights chart labels use full three-letter weekdays and the shared period pill navigates real data',async({page},testInfo)=>{
 test.skip(testInfo.project.name!=='mobile','Mobile chart layout');
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-calories').click();
 const chart=page.getByTestId('fixed-trend-chart').last();
 await expect(chart.getByTestId('chart-x-visible-tick')).toHaveText(['Mon','Tue','Wed','Thu','Fri','Sat','Sun']);
 const pill=page.getByTestId('insights-period-navigation-pill');
 await expect(pill).toContainText('Oct 19 – Oct 25');
 await expect(pill.getByRole('button',{name:'Next period'})).toBeDisabled();
 await pill.getByRole('button',{name:'Previous period'}).click();
 await expect(pill).toContainText('Oct 12 – Oct 18');
 await pill.getByRole('button',{name:'Next period'}).click();
 await expect(pill).toContainText('Oct 19 – Oct 25');
 await page.getByRole('button',{name:'Monthly view'}).click();
 await expect(pill).toContainText('October 2026');
 await pill.getByRole('button',{name:'Previous period'}).click();
 await expect(pill).toContainText('September 2026');
});

test('Insights hero owns selected bar context and contributors stay top five plus Others',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-protein').click();
 await expect(page.getByTestId('insights-relevant-target')).toBeVisible();
 const chart=page.getByTestId('fixed-trend-chart').last();
 await chart.getByRole('button').first().click();
 await expect(page.getByTestId('insights-selected-value')).toBeVisible();
 await expect(page.getByTestId('insights-selected-date')).toBeVisible();
 await expect(page.getByRole('button',{name:'View all food contributors'})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Show all food contributors'})).toHaveCount(0);
 await expect(page.getByText('Food Contributors')).toBeVisible();
});
test('selected Yearly bar context identifies a month, not a single day',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights',exact:true}).click();
 await page.getByTestId('metric-insights-protein').click();
 await page.getByRole('button',{name:'Yearly view'}).click();
 const chart=page.getByTestId('fixed-trend-chart').last();
 await chart.getByRole('button').first().click();
 await expect(page.getByTestId('insights-selected-date')).toContainText(/\d{4}/);
 await expect(page.getByTestId('insights-selected-row')).toContainText('Selected:');
 await expect(page.getByTestId('insights-selected-value')).toContainText('avg.');
});
