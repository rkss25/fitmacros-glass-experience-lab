import {test,expect} from './support/fixtures';

test('Profile Edit/Done preserves its original accessible matte action and section toggle',async({page})=>{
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

test('Onboarding Skip retains original opacity feedback and demo-entry behavior',async({page})=>{
 await page.goto('/');
 await page.getByTestId('onboarding-enter').click();
 const skip=page.getByRole('button',{name:'Skip to demo'});
 await expect(skip).toBeVisible();
 await expect(skip).toHaveCSS('background-color','rgba(0, 0, 0, 0)');
 const bounds=await skip.boundingBox();
 expect(bounds).toBeTruthy();
 await page.mouse.move(bounds!.x+bounds!.width/2,bounds!.y+bounds!.height/2);
 await page.mouse.down();
 await expect.poll(()=>skip.evaluate(el=>Number(getComputedStyle(el).opacity))).toBeLessThan(.99);
 await page.mouse.up();
 await expect(page).toHaveURL(/\/today(?:\?|$)/);
});
