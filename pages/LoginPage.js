import {test,expect} from '@playwright/test'
export class LoginPage{
    constructor(page){
        this.page = page;
        this.username =  page.locator('[name="username"]');
        this.password =  page.locator('[name="password"]');
        this.loginBtn =  page.getByRole('button', { name: 'Log In' });
    }

    async loginToApp(username,password){
        
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }
}