import { LightningElement, wire } from 'lwc';
import getTwentyContacts from '@salesforce/apex/ContactController.getTwentyContacts';

export default class ContactFetcher extends LightningElement {

    contacts;
    showTable = false;

    @wire(getTwentyContacts)
    wiredContacts({ error, data }) {
        if (data) {
            this.contacts = data;
        } else if (error) {
            console.error(error);
        }
    }

    handleFetch() {
        this.showTable = true;     // Show table only when button clicked
    }
}
