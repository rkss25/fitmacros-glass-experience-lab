import {test,expect} from '@playwright/test';
test('four-tab capsule and separate Plus open/close shared modal',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await expect(page.getByTestId('floating-bottom-nav')).toBeVisible();
 await page.getByRole('button',{name:'Insights'}).click();
 await expect(page.getByRole('button',{name:'Insights'})).toHaveAttribute('aria-current','page');
 await page.getByRole('button',{name:'Library'}).click();
 await expect(page.getByRole('textbox',{name:'Search library'})).toBeVisible();
 await page.getByRole('button',{name:'Simulator'}).click();
 await expect(page.getByText('Simulator is coming to the Lab')).toBeVisible();
 await page.getByRole('button',{name:'Food Log'}).click();
 await page.getByTestId('today-log-food').click();
 await expect(page.getByRole('button',{name:'Close logging modal'})).toBeVisible();
 await expect(page.getByTestId('floating-bottom-nav').filter({visible:true})).toHaveCount(0);
 await page.getByRole('button',{name:'Close logging modal'}).click();
 await expect(page.getByTestId('floating-bottom-nav')).toBeVisible();
});
test('Food Logs settings pill keeps existing Settings route',async({page})=>{
 await page.goto('/');await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Settings'}).click();
 await expect(page.getByText('DEMO ACCOUNT')).toBeVisible();
});
