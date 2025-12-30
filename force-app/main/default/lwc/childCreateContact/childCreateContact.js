import { LightningElement ,track, api} from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import LASTNAME_FIELD from '@salesforce/schema/Contact.LastName';
import ACCOUNTID_FIELD from '@salesforce/schema/Contact.AccountId'

export default class ChildCreateContact extends LightningElement {
    @api accountId;//recived from parent
    @track contactLastName = ''
    handleLastNameChange(event) {
        this.contactLastName = event.target.value;
    }
    createContact(){
        const fields = { };
        fields[LASTNAME_FIELD.fieldApiName] = this.lastName;
        fields[ACCOUNTID_FIELD.fieldApiName] = this.accountId;
        const recordInput = { apiName: CONTACT_OBJECT.objectApiName,
        fields };
    createRecord(recordInput)
    .then(contact => {
    this.dispatchEvent(
        new CustomEvent('contactcreated', {
        detail: { lastName: this.lastName, contactId:
        contact.id },
        bubbles: true // not required but okay
        })
        );
        })
    .catch(error => {
    // simple error handling
    console.error('Error creating contact', error);
        }); 
}
    }
