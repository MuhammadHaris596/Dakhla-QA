import {test,expect} from '@playwright/test'




const options = ['undergraduate','graduate','doctoral','associate']

test.describe('Filter Degree Programs',()=>{

    test.beforeEach(async({page})=>{

         await page.goto('https://dakhla.pk/programs')

    })

    test('Degree Level filter ',async({page})=>{

    for (const option of options){

    await page.getByLabel('Degree Level',{exact : true}).selectOption(option);

    await expect(page.getByRole('heading', { name: '390 Programs Found' })).toBeHidden()

    }



})


    test('Discipline filter', async ({ page }) => {
    await page.goto('https://dakhla.pk/programs');

    await page.getByLabel('Discipline', { exact: true }).selectOption({ label: 'Pharmacy' });

    const count = page.getByRole('heading', { name: /\d+ Programs Found/ });

    await expect(count).toBeVisible();
    
    await expect(count).not.toHaveText('390 Programs Found');
    
});

  test('Campus City filter ',async({page})=>{

    await page.getByLabel('Campus City',{exact : true}).selectOption("Karachi");

    await expect(page.getByRole('heading', { name: '390 Programs Found' })).toBeVisible()


})


    test('Max tuition fee slider reduces results', async ({ page }) => {
    await page.goto('https://dakhla.pk/programs');

    await page.getByRole('slider', { name: 'Maximum tuition fee' }).fill('100000');

    const count = page.getByRole('heading', { name: /\d+ Programs? Found/ });

    await expect(count).toBeVisible();

    await expect(count).not.toHaveText('390 Programs Found');
    
});

    test('Min tuition fee slider reduces results', async ({ page }) => {
    await page.goto('https://dakhla.pk/programs');

    await page.getByRole('slider', { name: 'Minimum tuition fee' }).fill('300000');

    const count = page.getByRole('heading', { name: /\d+ Programs? Found/ });

    await expect(count).toBeVisible();

    await expect(count).not.toHaveText('390 Programs Found');
   
});

})



