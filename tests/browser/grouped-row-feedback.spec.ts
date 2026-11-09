import {test,expect} from './support/fixtures';

test('Library uses square inner rows and one stable pressed plane',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Library',exact:true}).click();
 for(const kind of ['foods','recipes','meals']){
  const row=page.getByTestId('personal-library-'+kind);
  await expect(row).toBeVisible();
  await expect(row).toHaveCSS('border-radius','0px');
 }
 const row=page.getByTestId('personal-library-foods');
 const overlay=row.getByTestId('grouped-press-overlay');
 const stableBase=await row.evaluate(element=>getComputedStyle(element).backgroundColor);
 const bounds=await row.boundingBox();
 expect(bounds).not.toBeNull();
 await page.mouse.move(bounds!.x+bounds!.width/2,bounds!.y+bounds!.height/2);
 await page.mouse.down();
 await expect.poll(async()=>Number(await overlay.evaluate(element=>getComputedStyle(element).opacity)),
  {timeout:2500}).toBeGreaterThan(0.2);
 expect(await row.evaluate(element=>getComputedStyle(element).backgroundColor)).toBe(stableBase);
 await page.mouse.up();
 await expect(page.getByTestId('personal-library-category-foods')).toBeVisible();
});

test('Settings Pages uses the same grouped rows as Library and More',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.goto('/pages');
 for(const route of ['today','insights','outlook','library']){
  const row=page.getByTestId('pages-'+route);
  await expect(row).toBeVisible();
  await expect(row).toHaveCSS('border-radius','0px');
 }
});
