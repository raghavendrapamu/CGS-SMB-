import { LightningElement, track } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';

import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.LastName';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import EMAIL_FIELD from '@salesforce/schema/Account.Email';
export default class ParentCreateAccount extends LightningElement {
    @track accName = '';
    @track accountId='';
    @track LastName = '';
    @track accEmail = '';
    
    handleChange(event) {
        if (event.target.name === 'accName') {
            this.accName = event.target.value;
        } else if (event.target.name === 'accPhone') {
            this.accPhone = event.target.value;
        }
    }

    createAccount() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.accName;
        fields[PHONE_FIELD.fieldApiName] = this.accPhone;

        const recordInput = { apiName: ACCOUNT_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(result => {
                this.accountId = result.id;
                alert('Account Created: ' + this.accountId);
            })
            .catch(error => {
                console.error('Error creating account', error);
            });
    }
}
