import {test,expect} from '@playwright/test'
export class Productspage{
    constructor(page){
        this.page = page;
        this.prod=page.getByText('Add to cart').nth(3);
        this.viewcart = page.getByRole('link', { name: 'View Cart' });

    }
    async addToCart(){
        await this.prod.click();
        await this.viewcart.click();
        
    }
}