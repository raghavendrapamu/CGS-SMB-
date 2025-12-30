import { LightningElement, wire, track } from 'lwc';
import getContacts from '@salesforce/apex/ConController.getContacts';

export default class ContactWireSimple extends LightningElement {

    @track data = [];
    @track error;

    columns = [
        { label: 'First Name', fieldName: 'FirstName' },
        { label: 'Last Name', fieldName: 'LastName' },
        { label: 'Email', fieldName: 'Email', type: 'email' },
        { label: 'Phone', fieldName: 'Phone' }
    ];

    @wire(getContacts)
    wiredContacts({ error, data }) {
        if (data) {
            console.log('Contacts fetched:', data);
            this.data = data.map(c => ({
                Id: c.Id,
                FirstName: c.FirstName,
                LastName: c.LastName,
                Email: c.Email,
                Phone: c.Phone
            }));
            this.error = undefined;
        } else if (error) {
            console.error('Error in fetching Contacts:', error);
            this.error = error;
            this.data = undefined;
        }
    }
}
