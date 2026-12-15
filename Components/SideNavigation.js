import {test,expect} from '@playwright/test'
export class SideNavigation{
    constructor(page){
        this.page =page;
        this.openNewAcc = page.getByRole('link', { name: 'Open New Account' });
        this.accOverview =  page.getByRole('link', { name: 'Accounts Overview' });
        this.transferFunds= page.getByRole('link', { name: 'Transfer Funds' });
        this.billPay= page.getByRole('link', { name: 'Bill Pay' });
        this.findTransaction = page.getByRole('link', { name: 'Find Transactions' });
        this.updateContactInfo= page.getByRole('link', { name: 'Update Contact Info' });
        this.reuestLoan= page.getByRole('link', { name: 'Request Loan' });
        this.logout = page.getByRole('link', { name: 'Log Out' });
    }

    async gotoopenNewAcc(){
        await this.openNewAcc.click();
    }

        async gotoAccountOverview(){
        await this.accOverview.click();
    }

        async gototransferFunds(){
        await this.transferFunds.click();
    }

        async gotobillPay(){
        await this.billPay.click();
    }

        async gotofindTransaction(){
        await this.findTransaction.click();
    }

        async gotoupdateContactInfo(){
        await this.updateContactInfo.click();
    }

        async gotoreuestLoan(){
        await this.reuestLoan.click();
    }

            async clickOnLogout(){
        await this.logout.click();
    }

}