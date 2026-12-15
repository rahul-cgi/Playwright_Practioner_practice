
import { SideNavigation } from '../Components/SideNavigation';
import { expect } from '@playwright/test';

export class TransferFundsPage{
    constructor(page){
        this.page = page;
        this.amountfield = page.locator('#amount');
        this.tranferbtn = page.getByRole('button',{name:'TRANSFER'});
        this.sidenav = new SideNavigation(page);
    }

    async transferfunds(amount){
        await this.sidenav.gototransferFunds();
        await this.amountfield.fill(amount);
        await this.tranferbtn.click();
        await expect(await this.page.getByRole('heading', { name: 'Transfer Complete!' })).toHaveText("Transfer Complete!");
         
    }
 
}