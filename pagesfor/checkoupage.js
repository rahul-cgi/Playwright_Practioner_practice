import {test,expect} from '@playwright/test'
export class checkoupage{
    constructor(page){
        this.page = page;
        this.placeorder= page.getByRole('link', { name: 'Place Order' });

    }
    async clickonPlaceOrder(){
        await this.placeorder.click();
    }
}