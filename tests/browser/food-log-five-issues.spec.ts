import {test,expect} from '@playwright/test';

test('weekly Food Logs detail is compact without an inner scroller and period pill sits outside chart card',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByTestId('metric-daily-calories').click();
 const modal=page.getByTestId('compact-detail-content');
 await expect(modal).toBeVisible();
 await expect(modal.locator('div[style*="overflow-y: auto"]')).toHaveCount(0);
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
 await expect(page.getByRole('button',{name:'Copy Breakfast entries to tomorrow'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Delete all Breakfast entries'})).toBeVisible();
 await page.getByRole('button',{name:'Delete all Breakfast entries'}).click();
 await expect(page.getByTestId('compact-confirmation-content')).toBeVisible();
 await page.getByRole('button',{name:'Cancel deletion'}).click();
 await expect(page.getByTestId('meal-summary-Breakfast')).not.toContainText('0 Entries');
 await page.getByTestId('meal-ellipsis-Breakfast').click();
 await page.getByRole('button',{name:'Delete all Breakfast entries'}).click();
 await page.getByRole('button',{name:'Confirm delete'}).click();
 await expect(page.getByTestId('meal-summary-Breakfast')).toContainText('0 Entries');
});
