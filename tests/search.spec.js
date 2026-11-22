import {test,expect} from '@playwright/test'


const searchCases = [

  { search: 'Hamdard', expected: 'Hamdard' },
  { search: 'IBA',     expected: 'IBA' },
 
]


test('Query Search' ,async({page})=>{

  for(const {search , expected} of searchCases){

     await page.goto('https://dakhla.pk')

     await page.getByPlaceholder('Search').fill(search)

     await  page.getByRole("button",{name : "Search"}).click()

     await expect(page.getByText(expected)).toBeVisible()
  }
})



test.only("University Programs not in list shows no results",async({page})=>{

    await page.goto('https://dakhla.pk/programs')

    await page.getByPlaceholder('Search').fill("Lums")

    await  page.getByRole("button",{name : "Search"}).click()

     await expect(page.getByText("No matching degree programs found")).toBeVisible()

     await expect(page.getByText("Reset All Filters")).toBeVisible()


      await  page.getByText("Clear All").click()

    
})


