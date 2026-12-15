import { SideNavigation } from '../Components/SideNavigation';


export class AccountsOverviewPage{
    constructor(page){
        this.page= page;
        this.sidenavigation = new SideNavigation(page);
        this.accountid = page.locator('#accountTable').getByRole('link', { name: /^\d+$/ }).first();
        this.accountid1 = page.locator('#accountTable').getByRole('link', { name: /^\d+$/ }).last();
        this.sideNav = new SideNavigation(page);
    }
    async getAccId(){
         const accid= await this.accountid.textContent();
        return accid;
    }

        async getAccIdL(){
            const accid= await this.accountid1.textContent();
            return accid;
    }


}