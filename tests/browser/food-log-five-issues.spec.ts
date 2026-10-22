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
 await expect(page.getByRole('button',{name:'Copy Breakfast entries'})).toBeVisible();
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
