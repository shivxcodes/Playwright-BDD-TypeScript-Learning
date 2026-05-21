import { createBdd, test } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/loginpage';

const { Given, When, Then } = createBdd(test);

let loginPage: LoginPage;

Given('user opens login page', async ({ page }) => {

    loginPage = new LoginPage(page);

    await loginPage.openLoginPage();

});

When(
'user enters {string} and {string}',

async ({}, username,password)=>{

await loginPage.login(
username,
password
);

}
);

Then(
'user should see {string}',

async ({ page }, result) => {

if(result==="dashboard"){

await page.waitForURL(
'**/dashboard/**'
);

await expect(page)
.toHaveURL(/dashboard/);

}

else {

    const errorMessage = page.getByText('Invalid credentials');

    await expect(errorMessage)
    .toBeVisible();

}

});