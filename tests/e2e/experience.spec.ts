import {test,expect,type Page} from '@playwright/test';
import {mkdirSync} from 'node:fs';

function artifact(name:string){mkdirSync('artifacts/screenshots',{recursive:true});return 'artifacts/screenshots/'+test.info().project.name+'-'+name+'.png'}
async function navigate(page:Page,name:string){const target=page.getByRole('button',{name,exact:true});if(name==='More' && await target.count()===0){await page.getByRole('button',{name:'Open account menu'}).click();return;}await target.first().click()}
test.beforeEach(async({page})=>{
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('.experience-app')).toHaveAttribute('data-hydrated','true');
 await expect(page.getByRole('heading',{name:'Today.'})).toBeVisible();
});
test('responsive Today, Food and Insights are usable without horizontal overflow',async({page})=>{
 await expect(page.locator('.food-entry.diary').first().locator('.nutrition-macro')).toHaveCount(3);
 await page.screenshot({path:artifact('today'),fullPage:true});
 await navigate(page,'Food');
 await expect(page.getByRole('heading',{name:'Food.'})).toBeVisible();
 await expect(page.getByRole('searchbox',{name:'Search your food library'})).toBeVisible();
 await page.screenshot({path:artifact('food'),fullPage:true});
 const carousel=page.locator('.recent-carousel');
 await expect(carousel).toBeVisible();
 const initial=await carousel.evaluate(el=>el.scrollLeft);
 await page.getByRole('button',{name:'Next recent foods'}).click();
 await expect.poll(()=>carousel.evaluate(el=>el.scrollLeft)).toBeGreaterThan(initial);
 await page.getByRole('searchbox',{name:'Search your food library'}).fill('no-such-food-xyz');
 await expect(page.getByRole('button',{name:'Clear search'})).toBeVisible();
 await expect(page.getByText('No matches')).toBeVisible();
 await page.getByRole('button',{name:'Clear search'}).click();
 await expect(page.getByRole('searchbox',{name:'Search your food library'})).toHaveValue('');
 await navigate(page,'Insights');
 await expect(page.getByRole('heading',{name:'Insights.'})).toBeVisible();
 await page.screenshot({path:artifact('insights'),fullPage:true});
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);
});
test('quarter-serving nutrition agrees between composer and diary event snapshot',async({page})=>{
 await navigate(page,'Food');
 await page.getByRole('button',{name:'Quick log Scrambled eggs'}).last().click();
 const dialog=page.getByRole('dialog',{name:'Quick log'});
 await expect(dialog).toBeVisible();
 await expect(dialog.locator('.nutrition-facts.detailed')).toContainText('310');
 await page.getByRole('button',{name:'Add 0.25 servings'}).click();
 await expect(dialog.locator('.stepper-value')).toContainText('1.25');
 await expect(dialog.locator('.nutrition-facts.detailed')).toContainText('387.5');
 await dialog.getByRole('button',{name:'Snack'}).click();
 await expect(dialog.getByRole('button',{name:'Snack'})).toHaveAttribute('aria-pressed','true');
 await page.screenshot({path:artifact('quick-log'),fullPage:true});
 await dialog.getByRole('button',{name:'Confirm & log'}).click();
 await expect(dialog).not.toBeVisible();
 await navigate(page,'Today');
 const logged=page.locator('.food-entry.diary').filter({hasText:'387.5'});
 await expect(logged).toHaveCount(1);
 await expect(logged).toContainText('Scrambled eggs');
 await expect(logged).toContainText('26.3');
 await expect(logged).toContainText('33.8');
 await expect(logged).toContainText('16.3');
 await page.screenshot({path:artifact('today-after-log'),fullPage:true});
});
test('dialog Escape and persisted theme/accent controls',async({page})=>{
 await navigate(page,'Food');
 const trigger=page.getByRole('button',{name:'Quick log Berry yogurt'}).last();
 await trigger.click();
 await expect(page.getByRole('dialog',{name:'Quick log'})).toBeVisible();
 await page.keyboard.press('Escape');
 await expect(page.getByRole('dialog',{name:'Quick log'})).not.toBeVisible();
 await expect(trigger).toBeFocused();
 await navigate(page,'More');
 await page.getByRole('button',{name:'Dark',exact:true}).click();
 await expect(page.locator('.experience-app')).toHaveAttribute('data-theme','dark');
 await page.getByRole('button',{name:'Apricot accent'}).click();
 await expect(page.locator('.experience-app')).toHaveAttribute('data-accent','apricot');
 await page.screenshot({path:artifact('appearance-dark'),fullPage:true});
 await page.reload();
 await expect(page.locator('.experience-app')).toHaveAttribute('data-theme','dark');
 await expect(page.locator('.experience-app')).toHaveAttribute('data-accent','apricot');
});
