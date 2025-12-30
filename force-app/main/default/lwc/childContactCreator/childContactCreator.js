import { LightningElement, api, track } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';

import CONTACT_OBJECT from '@salesforce/schema/Contact';
import LASTNAME_FIELD from '@salesforce/schema/Contact.LastName';
import EMAIL_FIELD from '@salesforce/schema/Contact.Email';
import ACCOUNT_FIELD from '@salesforce/schema/Contact.AccountId';

export default class ChildContactCreator extends LightningElement {
    @api accountId; // received from parent

    @track lastName;
    @track email;

    handleLastNameChange(e) {
        this.lastName = e.target.value;
    }

    handleEmailChange(e) {
        this.email = e.target.value;
    }

    createContact() {
        const fields = {};
        fields[LASTNAME_FIELD.fieldApiName] = this.lastName;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[ACCOUNT_FIELD.fieldApiName] = this.accountId;

        const recordInput = {
            apiName: CONTACT_OBJECT.objectApiName,
            fields
        };

        createRecord(recordInput)
            .then((con) => {
                console.log('Contact Created: ' + con.id);
            })
            .catch(error => {
                console.error(error);
            });
    }
}
