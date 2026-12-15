import { test, expect } from '../fixtures/Parabankfixture';
import { LoginPage } from '../pages/LoginPage';
import { SideNavigation } from '../Components/SideNavigation';
import { OpenNewAccPage } from '../pages/OpenNewAccPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';
import { Customerapi } from '../services/Customerapi';
import { Accountapi } from '../services/Accountapi';
const username = "rahul123";
const password = "Rahul@23";

// test("Verify user can transfer funds successfully", async ({ page }) => {
//    // await page.goto('/parabank/index.htm');
//     // const lp = new LoginPage(page);
//     // await lp.loginToApp(username, password);
//     const transfunds = new TransferFundsPage(page);
//     await transfunds.transferfunds("100");
// })

test('Verifying account information from API', async ({ request,retriveCustomerId }) => {
      
    //2. using the customer id , get the account id's 
    const accountapi = new Accountapi(request);
    const accountdetails = await accountapi.getAccountDetails(retriveCustomerId);
    expect(accountdetails.status()).toEqual(200);
    const jsonresponse2 = await accountdetails.json();
    const ids = jsonresponse2.map(account => account.id);
    console.log(ids);

})

// test("Verify user can transfer funds successfully_", async ({ page, authenticatedUser }) => {
//     // await page.goto('https://parabank.parasoft.com/parabank/index.htm');
//     // const lp = new LoginPage(page);
//     // await lp.loginToApp(username, password);
//     const transfunds = new TransferFundsPage(page);
//     await transfunds.transferfunds("100");
// })


// test("Verify user can transfer funds successfully__", async ({ page, authenticatedUser }) => {
//     // await page.goto('https://parabank.parasoft.com/parabank/index.htm');
//     // const lp = new LoginPage(page);
//     // await lp.loginToApp(username, password);
//     const sidenav = new SideNavigation(page);
//     sidenav.gototransferFunds();
//     await expect(page.getByRole('heading' ,{name: 'Transfer Funds'})).toBeVisible();

// })

















test('Create new account', async ({ page }) => {
    // 1. Navigate to URL
    // await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    // 2. Login using user name and password
    // await page.locator('[name="username"]').fill('rahul123');
    // await page.locator('[name="password"]').fill('Rahul@23');
    // await page.getByRole('button', { name: 'Log In' }).click();
    // const lp = new LoginPage(page);
    // await lp.loginToApp(username, password);

    // 3. Go to accounts overview and get the accound Id
    const sidenav = new SideNavigation(page);
    //await page.getByRole('link', { name: 'Accounts Overview' }).click();
    await sidenav.gotoAccountOverview();
    const accOverPage = new AccountsOverviewPage(page);

    const accountid = await accOverPage.getAccId();
    console.log(accountid);

    // 4. Create new account and capture the account id created

    // await sidenav.gotoopenNewAcc();
    // //await page.getByRole('link', { name: 'Open New Account' }).click();
    // await page.locator('#type').selectOption('SAVINGS');
    // await page.locator('#fromAccountId').selectOption(accountid);
    // await page.getByRole('button', { name: 'Open New Account' }).click();
    const opennewAcc = new OpenNewAccPage(page);
    await opennewAcc.createNewAcc("SAVINGS", accountid);
    await expect(page.getByText('Account Opened!')).toBeVisible();
    const newaccountid = await page.locator('#newAccountId').textContent();
    console.log("New account ID :" + newaccountid);

    // 5. Log out
    await sidenav.clickOnLogout();
})



test.skip('Verifying account information from API_', async ({ request }) => {
    //1. Get customer id
    const customerapi = new Customerapi(request);
    const custmerDetails = await customerapi.getCustmerDetails(process.env.USERNAME_,process.env.PASSWORD_);
    // const response = await request.get('https://parabank.parasoft.com/parabank/services/bank/login/rahul123/Rahul@23',
    //     {
    //         headers: { Accept: 'application/json' }
    //     });
    expect(custmerDetails.status()).toBe(200);
    const jsonresponse = await custmerDetails.json();
    const customerid = jsonresponse.id;
    console.log(customerid);
    //2. using the customer id , get the account id's
    const accountapi = new Accountapi(request);
    const accountdetails = await accountapi.getAccountDetails(customerid);

    // const response2 = await request.get(`https://parabank.parasoft.com/parabank/services/bank/customers/${customerid}/accounts`,
    //     {
    //         headers:
    //             { Accept: 'application/json' }
    //     });
    expect(accountdetails.status()).toBe(200);
    const jsonresponse2 = await accountdetails.json();
    expect(accountdetails.status()).toEqual(200);

    const ids = jsonresponse2.map(account => account.id);
    console.log("Account IDs:", ids);

})


// test.skip("login", async ({ page }) => {
//     await page.goto('https://parabank.parasoft.com/parabank/index.htm');
//     const lp = new LoginPage(page);

//     await lp.loginToApp(username, password);
// })
