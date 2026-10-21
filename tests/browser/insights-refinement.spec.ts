import {test,expect} from '@playwright/test';

test('all primary Insight detail views have semantic filled icon badges and stable chart geometry',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Insights'}).click();
 const combo=page.getByTestId('metric-insights-combined_macros');
 await expect(combo).toBeVisible();
 await expect(combo.getByTestId('fixed-trend-chart')).toBeVisible();
 await expect(combo.getByTestId('fixed-trend-chart').getByRole('button')).toHaveCount(7);
 await page.getByTestId('metric-insights-streak').click();
 await expect(page.getByTestId('metric-badge-streak')).toBeVisible();
 const chart=page.getByTestId('fixed-trend-chart');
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
 await page.getByRole('button',{name:'Insights'}).click();
 await page.getByRole('button',{name:'Edit widgets'}).click();
 await expect(page.getByTestId('metric-badge-streak')).toBeVisible();
 await expect(page.getByTestId('metric-badge-calories')).toBeVisible();
 await expect(page.getByRole('button',{name:'Move Streak up'})).toHaveCount(0);
 await expect(page.getByRole('button',{name:'Move Combined Macros down'})).toBeVisible();
 await expect(page.getByLabel(/Drag to reorder/)).toHaveCount(0);
 await page.getByRole('button',{name:'Collapse Active Metrics'}).click();
 await expect(page.getByTestId('widget-group-summary').first()).toContainText('widgets');
 await page.getByRole('button',{name:'Expand Active Metrics'}).click();
 await page.getByRole('button',{name:'Expand Carbs'}).click();
 await page.getByRole('button',{name:'Add Fiber'}).click();
 await expect(page.getByRole('button',{name:'Remove Fiber'})).toBeVisible();
});
