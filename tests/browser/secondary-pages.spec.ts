import {test,expect} from './support/fixtures';

test('Pages destinations use accessible links and preserve navigation targets',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.goto('/pages');
 const link=page.getByTestId('pages-today');
 await expect(link).toBeVisible();
 await expect(link).toHaveAttribute('aria-label','Food Logs');
 // The secondary link keeps one transparent resting plane even while pressed.
 const rest=await link.evaluate(el=>getComputedStyle(el).backgroundColor);
 expect(rest).toBe('rgba(0, 0, 0, 0)');
 const box=await link.boundingBox();
 expect(box).toBeTruthy();
 await page.mouse.move(box!.x+box!.width/2,box!.y+box!.height/2);
 await page.mouse.down();
 await expect.poll(()=>link.evaluate(el=>getComputedStyle(el).backgroundColor)).toBe(rest);
 await page.mouse.up();
 await expect(page).toHaveURL(/\/today(?:\?|$)/);
});

test('About and Resources retain their placeholder contracts',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.goto('/resources');
 await expect(page.getByText('More resources are coming to the Lab.')).toBeVisible();
 await page.goto('/about');
 await expect(page.getByText('This is an isolated design and functionality demonstration, not your production account.')).toBeVisible();
});
