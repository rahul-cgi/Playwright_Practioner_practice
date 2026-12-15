import {test,expect} from '@playwright/test'
export class loginPage{
    constructor(page){
        this.page = page;
        this.loginbtn= page.getByRole('link', { name: ' Signup / Login' });
        this.username=page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
        this.password=page.getByRole('textbox', { name: 'Password' });
        this.login=page.getByRole('button', { name: 'Login' });
    }

    async gotologin(){
        await this.loginbtn.click();
    }

    async logintoapplication(username,password){
        await this.username.fill(username);
        await this.username.fill(password);
        await this.login.click();
    }
}