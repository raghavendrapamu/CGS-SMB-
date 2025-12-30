import { LightningElement,track } from 'lwc';
import { getObjectInfo } from 'lightning/uiObjectInfoApi';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';

export default class ParentCreateAccount extends LightningElement {
    @track accountFirstName = '';
    @track accountName = '';
    @track accountId = 'null';
    @track accountEmail = '';
    @track showChild = false;
    @track contactLastName = '';
    handleAccountNameChange(event) {
        this.accountName = event.target.value;
    }
    createAccount() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.accountName;
        fields['Email__c'] = this.accountEmail;
        const recordInput = { apiName: ACCOUNT_OBJECT.objectApiName,
        fields };
    createRecord(recordInput)
    .then(account => {
    this.accountId = account.id;
    this.accountFirstName = '';
    this.accountName = '';
    this.accountEmail = '';
    
    this.showChild = true; // show child to create contact
    this.contactLastName = '';
    })
    .catch(error => {
    // simple error handling
 // in class: console.log or show toast using
    lightning/platformShowToastEvent
    console.error('Error creating account', error);
    this.showChild = false;
    });
    }
 // handle event from child
    handleContactCreated(event) {
    // event.detail can be a string or object (we'll expect lastName)
    const detail = event.detail;
    // if child sends object: detail.lastName; else assume detail is
    lastName
    this.contactLastName = detail && detail.lastName ? detail.lastName
    : detail;
    this.showChild = false; // hide child
    }
    }
