import { LightningElement, track } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';

import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import EMAIL_FIELD from '@salesforce/schema/Account.PersonEmail'; 
import LASTNAME_FIELD from '@salesforce/schema/Account.PersonLastName';

export default class ParentAccountCreator extends LightningElement {
    @track accountName;
    @track accountEmail;
    @track accountLastName;
    @track accountPhone;
    @track accountId;

    handleNameChange(e) {
        this.accountName = e.target.value;
    }
    handleEmailChange(e) {
        this.accountEmail = e.target.value;
    }
    handleLastNameChange(e) {
        this.accountLastName = e.target.value;
    }
    handlePhoneChange(e) {
        this.accountPhone = e.target.value;
    }

    createAccount() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.accountName;
        fields[EMAIL_FIELD.fieldApiName] = this.accountEmail;
        fields[LASTNAME_FIELD.fieldApiName] = this.accountLastName;
        fields[PHONE_FIELD.fieldApiName] = this.accountPhone;

        const recordInput = {
            apiName: ACCOUNT_OBJECT.objectApiName,
            fields
        };

        createRecord(recordInput)
            .then((acc) => {
                this.accountId = acc.id; // store Account Id
            })
            .catch(error => {
                console.error(error);
            });
    }
}
