import {test,expect} from './support/fixtures';

test('personal Library manages a user recipe inside one Fixed Modal',async({page})=>{
 await page.goto('/');
 await page.getByTestId('demo-enter').click();
 await page.getByRole('button',{name:'Library',exact:true}).click();
 await expect(page.getByTestId('personal-library-foods')).toBeVisible();
 await expect(page.getByTestId('personal-library-recipes')).toBeVisible();
 await expect(page.getByTestId('personal-library-meals')).toBeVisible();
 await expect(page.getByRole('textbox',{name:'Search library'})).toHaveCount(0);
 await page.getByTestId('personal-library-recipes').click();
 await page.getByTestId('library-create').click();
 const modal=page.getByTestId('personal-library-editor');
 await expect(modal).toBeVisible();
 await modal.getByRole('textbox',{name:'Recipe name'}).fill('Homemade eggs');
 await modal.getByTestId('library-add-ingredient').click();
 await expect(modal.getByTestId('library-inline-ingredient-search')).toBeVisible();
 await modal.getByRole('textbox',{name:'Search ingredients'}).fill('egg');
 await expect(modal.getByTestId('library-ingredient-search')).toBeVisible();
 await modal.getByRole('button',{name:/Add ingredient Egg/}).first().click();
 await expect(modal.getByTestId('library-inline-ingredient-search')).toHaveCount(0);
 await expect(modal.getByText('Derived nutrition')).toBeVisible();
 await modal.getByTestId('fixed-modal-confirm').click();
 await expect(modal).toHaveCount(0);
 await expect(page.getByText('Homemade eggs')).toBeVisible();
 await page.getByText('Homemade eggs').click();
 await expect(page.getByTestId('personal-library-editor')).toBeVisible();
});
