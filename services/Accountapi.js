import { test, expect } from '@playwright/test'

export class Accountapi {
    constructor(request) {
        this.request = request;
    }

    async getAccountDetails(customerid) {

        return await this.request.get(`/parabank/services/bank/customers/${customerid}/accounts`,
            {
                headers: {
                    Accept: 'application/json'
                }
            }
        );
    }
    async createAccount(customerId, accountType, fromAccountId) {
        return await this.request.post(`/parabank/services/bank/createAccount?customerId=${customerId}&newAccountType=${accountType}&fromAccountId=${fromAccountId}`,
            {
                headers: {
                    Accept: 'application/json'
                }
            }
        );
    }
}