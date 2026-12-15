import {test,expect} from '@playwright/test';
import { SideNavigation } from '../Components/SideNavigation';

export class OpenNewAccPage{
    constructor(page){
        this.page = page;
        this.sidenav= new SideNavigation(page);
        this.accType = page.locator('#type');
        this.fromAccId =page.locator('#fromAccountId');
        this.openNewAccBtn= page.getByRole('button', { name: 'Open New Account' });
    
    }


    async createNewAcc(accType, AccId){
        await this.sidenav.gotoopenNewAcc();
        await this.accType.selectOption(accType);
        await this.fromAccId.selectOption(AccId);
        await this.openNewAccBtn.click();

    }


}