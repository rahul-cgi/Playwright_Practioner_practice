import { test, expect } from '../fixtures/Parabankfixture';
import { SideNavigation } from '../Components/SideNavigation';
import { OpenNewAccPage } from '../pages/OpenNewAccPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';

import { Accountapi } from '../services/Accountapi';


test.skip('Create new account', async ({ page, request, retriveCustomerId}) => {
    // 1. Navigate to URL
    await page.goto('/parabank/overview.htm');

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
    await expect(page.getByText('Congratulations, your account is now open. ')).toBeVisible();

    const accountapi = new Accountapi(request);
    const accountdetails = await accountapi.getAccountDetails(retriveCustomerId);
    expect(accountdetails.status()).toEqual(200);
    const jsonresponse2 = await accountdetails.json();
    const ids = jsonresponse2.map(account => account.id);
    console.log(ids);

    expect(ids).toContain(Number(newaccountid.trim()));
    // 5. Log out
    // await sidenav.clickOnLogout();
})




test.skip('Create account using API and verify in UI', async ({ page, request,retriveCustomerId }) => {



    const customerId = retriveCustomerId;
    const accountapi = new Accountapi(request);
    const accountdetails = await accountapi.getAccountDetails(customerId);
    const accounts = await accountdetails.json();
    console.log(accounts);
    const accountid = accounts[0].id;

    const response = await accountapi.createAccount(customerId,0,accountid);
    const responseBody = await response.json();
    console.log(responseBody);
    const newAccountId = responseBody.id;
    console.log("new acc Id:", newAccountId);

    await page.goto('/parabank/overview.htm');
    const sidenav = new SideNavigation(page);
    await sidenav.gotoAccountOverview();
    const accOverPage = new AccountsOverviewPage(page);
    const uiAccountid1 = await page.locator('#accountTable').getByRole('link', { name: /^\d+$/ }).last().textContent();
    console.log(" Account ID:", uiAccountid1);

    expect(uiAccountid1).toBe(String(newAccountId));



});



test.skip('Dynamic Table - Verify Chrome CPU value', async ({ page }) => {
 
  await page.goto('http://www.uitestingplayground.com/dynamictable');
 
  // Get column headers
  const headers = await page
    .getByRole('columnheader')
    .allTextContents();
 
  // Find CPU column position
  const cpuIndex = headers.findIndex(
    header => header.trim() === 'CPU'
  );
  console.log(cpuIndex);
  expect(cpuIndex).toBeGreaterThanOrEqual(0);
 
  // Find Chrome row
  const chromeRow = page.getByRole('row').filter({
    has: page.getByRole('cell', {
      name: 'Chrome',
      exact: true
    })
  });
  console.log(chromeRow);
 
  await expect(chromeRow).toHaveCount(1);
 
  // Get cells
  const cells = chromeRow.getByRole('cell');
 
  await expect(cells).toHaveCount(headers.length);
 
  // Get CPU value
  const cpuValue = (await cells.nth(cpuIndex).innerText()).trim();
 
  // Verify against yellow label
  await expect(page.locator('.bg-warning'))
    .toHaveText(`Chrome CPU: ${cpuValue}`);
 
});



test.only('HandsonPractice', async ({ page }) => {
    page.goto("https://www.automationexercise.com/")

});