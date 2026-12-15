import {test,expect} from '@playwright/test'
export class Homepage{
    constructor(page){
        this.page = page;
        this.products=page.getByRole('link', { name: ' Products' });
    }
    async gotoproductspage(){
        await this.products.click();
    }
}