import { LightningElement, api } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';

import CONTACT_OBJECT from '@salesforce/schema/Contact';
import FIRSTNAME_FIELD from '@salesforce/schema/Contact.FirstName';
import LASTNAME_FIELD from '@salesforce/schema/Contact.LastName';
import EMAIL_FIELD from '@salesforce/schema/Contact.Email';
import PHONE_FIELD from '@salesforce/schema/Contact.Phone';
import ACCOUNTID_FIELD from '@salesforce/schema/Contact.AccountId';

export default class ChildContactCreator extends LightningElement {
    @api accountId;   // coming from parent

    firstName = '';
    lastName = '';
    email = '';
    phone = '';
    successMessage = '';

    handleFirstName(event) { this.firstName = event.target.value; }
    handleLastName(event) { this.lastName = event.target.value; }
    handleEmail(event) { this.email = event.target.value; }
    handlePhone(event) { this.phone = event.target.value; }

    createContact() {
        const fields = {};

        fields[FIRSTNAME_FIELD.fieldApiName] = this.firstName;
        fields[LASTNAME_FIELD.fieldApiName] = this.lastName;
        fields[EMAIL_FIELD.fieldApiName] = this.email;
        fields[PHONE_FIELD.fieldApiName] = this.phone;
        fields[ACCOUNTID_FIELD.fieldApiName] = this.accountId;  // Linking to parent

        const recordInput = { apiName: CONTACT_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(() => {
                this.successMessage = 'Contact Created Successfully!';
            })
            .catch(error => {
                console.error(error);
            });
    }
}
