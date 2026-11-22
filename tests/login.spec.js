// @ts-check
import { test, expect } from '@playwright/test';


test.describe('Login page',()=>{

      test.beforeEach(async({page})=>{
        await page.goto('https://dakhla.pk/login');
      })


      test('valid login', async ({ page }) => {
        await page.getByPlaceholder('you@example.com').fill('jawedharis55@gmail.com')
        await page.getByLabel('Password').fill('Beta2026')
        await page.getByText('Sign in').click()
       
      });

      test.only('wrong credientials', async ({ page }) => {
        await page.getByPlaceholder('you@example.com').fill('jawedharis55@gmail.com')
        await page.getByLabel('Password').fill('beta2026')
        await page.getByText('Sign in').click()
        await expect(page.getByText('Invalid email or password')).toBeVisible()
       
      });


  
})


