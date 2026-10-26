import {test,expect} from './support/fixtures';

test('Food Logs detail plot fills the card at a tall phone viewport and remains stable by week',async({page})=>{
 await page.setViewportSize({width:390,height:960});
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 const sheet=page.getByTestId('week-detail-fixed-modal');
 await expect(sheet).toBeVisible();
 const card=sheet.getByTestId('week-chart-card');
 const chart=card.getByTestId('fixed-trend-chart');
 const interiorDifference=async()=>{
  const outer=await card.boundingBox();
  const inner=await chart.boundingBox();
  return outer&&inner?Math.abs(outer.height-inner.height-18):999;
 };
 await expect.poll(interiorDifference).toBeLessThanOrEqual(3);
 const first=await chart.boundingBox();
 expect(first!.height).toBeGreaterThan(255);
 await expect(sheet.getByTestId('week-consumed-goal')).toBeVisible();
 await expect(sheet.getByTestId('week-meal-legend')).toBeVisible();
 await expect(sheet.getByTestId('week-navigation-pill')).toBeVisible();
 await sheet.getByRole('button',{name:'Previous week'}).click();
 await expect.poll(interiorDifference).toBeLessThanOrEqual(3);
 const second=await chart.boundingBox();
 expect(Math.abs(second!.height-first!.height)).toBeLessThanOrEqual(2);
 await expect(chart.getByTestId('chart-x-axis-baseline')).toBeVisible();
 await sheet.getByRole('button',{name:'Close'}).click();
 await expect(sheet).toHaveCount(0);
});

test('Copy/Move destination summary stays with its selector while months change',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Copy Breakfast entries'}).click();
 const sheet=page.getByTestId('meal-destination-fixed-modal');
 await expect(sheet).toBeVisible();
 const group=sheet.getByTestId('destination-meal-group');
 const selector=group.getByTestId('destination-meal-picker');
 const summary=group.getByTestId('destination-count');
 await expect(summary).toContainText('Choose one or more destination dates');
 const summaryGap=async()=>{
  const select=await selector.boundingBox();
  const help=await summary.boundingBox();
  return select&&help?help.y-(select.y+select.height):999;
 };
 await expect.poll(summaryGap).toBeGreaterThanOrEqual(0);
 await expect.poll(summaryGap).toBeLessThanOrEqual(12);
 await sheet.getByRole('button',{name:'Next destination month'}).click();
 await expect(sheet.getByText('November 2026',{exact:true})).toBeVisible();
 await expect.poll(summaryGap).toBeLessThanOrEqual(12);
 await sheet.getByTestId('destination-date-2026-11-05').click();
 await expect(summary).toContainText('1 date');
 await expect.poll(summaryGap).toBeLessThanOrEqual(12);
 await expect(sheet.getByTestId('destination-calendar-card').locator('[data-testid^="destination-date-"]')).toHaveCount(42);
});
