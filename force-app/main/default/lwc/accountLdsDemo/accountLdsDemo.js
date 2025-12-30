import { LightningElement, api, wire } from 'lwc';
import { getRecord, updateRecord } from 'lightning/uiRecordApi';

// fields to fetch
const FIELDS = [
    'Account.Name',
    'Account.AnnualRevenue',
    'Account.Phone'
];

export default class AccountLdsDemo extends LightningElement {
    @api recordId;      // record page provides this automatically
    newRevenue;

    @wire(getRecord, { recordId: '$recordId', fields: FIELDS })
    accountRecord;

    get name() {
        return this.accountRecord?.data?.fields?.Name?.value || '';
    }
    get phone() {
        return this.accountRecord?.data?.fields?.Phone?.value || '';
    }
    get annualRevenue() {
        return this.accountRecord?.data?.fields?.AnnualRevenue?.value || 0;
    }

    handleRevenueChange(evt) {
        this.newRevenue = evt.target.value;
    }

    updateRevenue() {
        const fields = {
            Id: this.recordId,
            AnnualRevenue: this.newRevenue
        };
        updateRecord({ fields })
            .then(() => {
                // show success (replace with lightning-toast for production)
                // getRecord wire auto-refreshes cached record so UI updates
                alert('Annual Revenue updated successfully');
            })
            .catch(error => {
                alert('Update failed: ' + (error?.body?.message || error.message));
            });
    }
}
