import {test,expect} from './support/fixtures';

test('Goals choice chips remain single-selected and do not navigate when toggled',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.goto('/goals');
 const maintain=page.getByRole('button',{name:'Maintain Weight',exact:true});
 const lose=page.getByRole('button',{name:'Lose Weight',exact:true});
 await expect(maintain).toBeVisible();
 await maintain.click();
 await expect(maintain).toHaveAttribute('aria-selected','true');
 await lose.click();
 await expect(lose).toHaveAttribute('aria-selected','true');
 await expect(maintain).toHaveAttribute('aria-selected','false');
 await expect(page).toHaveURL(/\/goals(?:\?|$)/);
});

test('Onboarding retains its explanatory activity options and sex selection',async({page})=>{
 await page.goto('/');
 await page.getByTestId('onboarding-enter').click();
 const female=page.getByRole('button',{name:'Female',exact:true});
 const male=page.getByRole('button',{name:'Male',exact:true});
 await expect(female).toBeVisible();
 await male.click();
 await expect(male).toHaveAttribute('aria-selected','true');
 await expect(female).toHaveAttribute('aria-selected','false');
 await expect(page.getByRole('button',{name:'Mostly seated',exact:true})).toBeVisible();
 await expect(page.getByRole('button',{name:'Moderately active',exact:true})).toBeVisible();
});
