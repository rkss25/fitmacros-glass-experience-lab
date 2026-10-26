import {test,expect} from './support/fixtures';

test('Profile section Edit and Done remain accessible text-only actions',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.goto('/profile');
 const edit=page.getByRole('button',{name:'Edit Personal Information'});
 await expect(edit).toBeVisible();
 await expect(edit).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await edit.click();
 const done=page.getByRole('button',{name:'Done editing Personal Information'});
 await expect(done).toBeVisible();
 await expect(page.getByRole('textbox',{name:'Name'})).toBeVisible();
 await done.click();
 await expect(edit).toBeVisible();
});

test('Onboarding Skip is a no-fill command that still enters the demo',async({page})=>{
 await page.goto('/');
 await page.getByTestId('onboarding-enter').click();
 const skip=page.getByRole('button',{name:'Skip to demo'});
 await expect(skip).toBeVisible();
 await expect(skip).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 await skip.click();
 await expect(page).toHaveURL(/\/today(?:\?|$)/);
});
