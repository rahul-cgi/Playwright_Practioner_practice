import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate as a customer', async ({ page }) => {
    console.log("Username available:", !!process.env.USERNAME_);
    console.log("Password available:", !!process.env.PASSWORD_);
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    const lp = new LoginPage(page);
    await lp.loginToApp(process.env.USERNAME_, process.env.PASSWORD_);
    await expect(page).toHaveURL(/overview\.htm/);
    await page.context().storageState({
        path: authFile
    });
});
