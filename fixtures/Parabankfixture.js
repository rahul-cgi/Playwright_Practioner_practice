import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SideNavigation } from '../Components/SideNavigation';
import { Customerapi } from '../services/Customerapi';

export const test = base.extend({
    authenticatedUser: async ({ page }, use) => {
        //setup
        await page.goto('/parabank/overview.htm');

        // const lp = new LoginPage(page);
        // await lp.loginToApp('rahul123', 'Rahul@23');
        await use(page);
        //teardown
        // const sidenav = new SideNavigation(page);
        // await sidenav.clickOnLogout();
    },
    retriveCustomerId: async ({ request }, use) => {
        const customerapi = new Customerapi(request)
        const customerdetails = await customerapi.getCustomerDetails(process.env.USERNAME_, process.env.PASSWORD_);
        const jsonresponse = await customerdetails.json();
        const customerid = jsonresponse.id;
        console.log(customerid);
        await use(customerid);
    }
})


export { expect };