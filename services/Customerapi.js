export class Customerapi {

    constructor(request) {
        this.request = request;
    }

    async getCustomerDetails(username, password) {

        const response = await this.request.get(
            `/parabank/services/bank/login/${username}/${password}`,
            {
                headers: {
                    Accept: 'application/json'
                }
            }
        );

        return response;
    }
}