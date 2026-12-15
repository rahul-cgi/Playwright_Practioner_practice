import {test,expect} from '@playwright/test'
export class cartpage{
    constructor(page){
        this.page = page;
        this.pTcheckout=page.getByText('Proceed To Checkout');

    }

    async clickonCheckout(){
        this.pTcheckout.click();
    }
}