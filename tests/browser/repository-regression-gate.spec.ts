import {test,expect} from './support/fixtures';

// Browser acceptance gate for the previous six increments and retrospective cleanup.
// These tests use the existing local webServer; they do not run on GitHub Actions.
async function enterDemo(page:import('@playwright/test').Page){
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
}
test('Manual Food: one Check validates, and X requires an explicit dirty-form decision',async({page})=>{
 await enterDemo(page);
 await page.goto('/manual');
 const sheet=page.getByTestId('manual-food-fixed-modal');
 const check=sheet.getByTestId('fixed-modal-confirm');
 await expect(check).toHaveCount(1);
 await expect(sheet.getByRole('button',{name:'Save manual food'})).toHaveCount(1);
 await expect(sheet.getByRole('button',{name:'Save manual food'})).toBeVisible();
 await page.getByRole('textbox',{name:'Food name'}).fill('QA unsaved draft');
 await page.getByRole('textbox',{name:'Serving (grams)'}).fill('0');
 await check.click();
 await expect(sheet).toBeVisible();
 await expect(page.getByText('Enter food name, serving weight and valid nonnegative nutrients.')).toBeVisible();
 await sheet.getByRole('button',{name:'Cancel changes'}).click();
 await expect(page.getByText('Discard changes?',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Keep editing'}).click();
 await expect(sheet.getByRole('textbox',{name:'Food name'})).toHaveValue('QA unsaved draft');
 await sheet.getByRole('button',{name:'Cancel changes'}).click();
 await page.getByRole('button',{name:'Discard changes'}).click();
 await expect(sheet).toHaveCount(0);
});

test('Logging review: invalid portion cannot be saved, and dismiss remains distinct from Check',async({page})=>{
 await enterDemo(page);
 await page.getByRole('button',{name:'Add food to Lunch'}).click();
 const sheet=page.getByTestId('logging-fixed-modal');
 await page.getByRole('textbox',{name:'Search or Ask food'}).fill('almonds');
 await page.getByRole('button',{name:/^Choose Almonds/}).first().click();
 const check=sheet.getByTestId('fixed-modal-confirm');
 await expect(check).toHaveCount(1);
 await expect(sheet.getByRole('button',{name:'Confirm food log'})).toHaveCount(1);
 await page.getByRole('textbox',{name:'Weight (g) for Almonds'}).fill('0');
 await check.click();
 await expect(sheet).toBeVisible();
 await expect(page.getByText('Enter a valid weight or volume (up to 5000 g equivalent).')).toBeVisible();
 await sheet.getByRole('button',{name:'Cancel changes'}).click();
 await expect(page.getByText('Discard changes?',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Keep editing'}).click();
 await expect(sheet).toBeVisible();
 await sheet.getByRole('button',{name:'Cancel changes'}).click();
 await page.getByRole('button',{name:'Discard changes'}).click();
 await expect(sheet).toHaveCount(0);
});

test('Food Search: Add to diary uses the only header Check and respects invalid amounts',async({page})=>{
 await enterDemo(page);
 await page.goto('/food-log');
 await page.getByTestId('food-search').fill('egg');
 await page.getByTestId('food-fitmacros-egg-raw').click();
 const sheet=page.getByTestId('food-serving-fixed-modal');
 const check=sheet.getByTestId('fixed-modal-confirm');
 await expect(check).toHaveCount(1);
 await expect(sheet.getByRole('button',{name:'Add to diary'})).toHaveCount(1);
 await sheet.getByTestId('serving-grams').fill('0');
 await check.click();
 await expect(sheet).toBeVisible();
 await expect(page.getByText('Enter a valid amount up to 5000 g equivalent.')).toBeVisible();
 await sheet.getByTestId('serving-grams').fill('50');
 await check.click();
 await expect(page).toHaveURL(/\/today(?:\?|$)/);
 await expect(sheet).toHaveCount(0);
});

test('Demo Tools: Reset requires its own two-step destructive confirmation',async({page})=>{
 await enterDemo(page);
 await page.goto('/settings');
 const reset=page.getByRole('button',{name:'Reset Demo Data',exact:true});
 await expect(reset).toBeVisible();
 await reset.click();
 await expect(page.getByRole('button',{name:'Confirm Reset Demo Data'})).toBeVisible();
 await expect(page.getByText(/Reset clears your demo food log/)).toBeVisible();
 await expect(page.getByText('DEMO ACCOUNT')).toBeVisible();
 await page.getByRole('button',{name:'Confirm Reset Demo Data'}).click();
 await expect(page.getByTestId('demo-enter')).toBeVisible();
});

test('Appearance: themed card surfaces remain coherent across Pages and Demo Tools',async({page})=>{
 await enterDemo(page);
 await page.goto('/appearance');
 await page.getByTestId('theme-option-light').click();
 await page.goto('/pages');
 await expect(page.getByText('Explore fitmacros',{exact:true}).locator('..'))
  .toHaveCSS('background-color','rgb(251, 252, 253)');
 await expect.poll(()=>page.evaluate(()=>getComputedStyle(document.body).backgroundColor))
  .toBe('rgb(238, 240, 241)');
 await page.goto('/appearance');
 await page.getByTestId('theme-option-dark').click();
 await page.getByTestId('theme-option-light').click();
 await page.getByTestId('theme-option-dark').click();
 await expect(page.getByTestId('theme-option-dark')).toHaveAttribute('aria-checked','true');
 await page.goto('/pages');
 await expect.poll(()=>page.evaluate(()=>getComputedStyle(document.body).backgroundColor))
  .toBe('rgb(16, 16, 18)');
 await expect(page.getByText('Explore fitmacros',{exact:true}).locator('..'))
  .toHaveCSS('background-color','rgb(32, 32, 35)');
 await page.goto('/settings');
 await expect(page.getByText('DEMO ACCOUNT').locator('..').locator('..'))
  .toHaveCSS('background-color','rgb(32, 32, 35)');
 await expect(page.getByRole('button',{name:'Restart Onboarding'})).toBeVisible();
 await expect(page.getByRole('button',{name:'Reset Demo Data'})).toBeVisible();
 // Detect unintentional horizontal overflow in either the desktop or mobile project.
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+2)).toBe(true);
 await page.goto('/appearance');
 await page.getByTestId('theme-option-light').click();
 await page.goto('/pages');
 await expect(page.getByText('Explore fitmacros',{exact:true}).locator('..'))
  .toHaveCSS('background-color','rgb(251, 252, 253)');
});
