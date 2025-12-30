import { LightningElement, track } from 'lwc';

import { 
    createRecord, 
    updateRecord, 
    deleteRecord, 
    getRecord 
} from 'lightning/uiRecordApi';

import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import NAME_FIELD from '@salesforce/schema/Account.Name';

export default class AccountLdsCRUD extends LightningElement {

    @track accName = '';
    @track recordId;
    @track accData;

    handleNameChange(event) {
        this.accName = event.target.value;
    }

    // CREATE
    createAcc() {
        const fields = {};
        fields[NAME_FIELD.fieldApiName] = this.accName;

        const recordInput = { apiName: ACCOUNT_OBJECT.objectApiName, fields };

        createRecord(recordInput)
            .then(account => {
                this.recordId = account.id;
                alert('Account Created: ' + account.id);
            })
            .catch(error => {
                console.error(error);
            });
    }

    // READ
    getAcc() {
        if (!this.recordId) {
            alert('Create an account first!');
            return;
        }

        getRecord({ recordId: this.recordId, fields: [NAME_FIELD] })
            .then(data => {
                this.accData = data;
            })
            .catch(error => {
                console.error(error);
            });
    }

    // UPDATE
    updateAcc() {
        if (!this.recordId) {
            alert('Create an account first!');
            return;
        }

        const fields = {};
        fields['Id'] = this.recordId;
        fields[NAME_FIELD.fieldApiName] = this.accName;

        const recordInput = { fields };

        updateRecord(recordInput)
            .then(() => {
                alert('Account Updated');
            })
            .catch(error => {
                console.error(error);
            });
    }

    // DELETE
    deleteAcc() {
        if (!this.recordId) {
            alert('Create an account first!');
            return;
        }

        deleteRecord(this.recordId)
            .then(() => {
                alert('Account Deleted');
                this.recordId = null;
                this.accData = null;
            })
            .catch(error => {
                console.error(error);
            });
    }
}
