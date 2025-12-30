import { LightningElement, wire} from 'lwc';
import getAccountData from '@salesforce/apex/AccController.getAccountData';
export default class AccountDataTable extends LightningElement {
    accounts;
    columns = [
        { label: 'Account Name', fieldName: 'Name' },
        { label: 'Phone', fieldName: 'Phone', type: 'phone' },
    ];
    @wire (getAccountData)
    wiredAccounts({ error, data }) {
        if (data) {
            this.accounts = data;
        } else if (error) {
            console.error('Error fetching account data:', error);
        }
    }

}