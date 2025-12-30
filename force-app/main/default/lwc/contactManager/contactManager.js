import { LightningElement, wire } from 'lwc';
import getContacts from '@salesforce/apex/ConController.getContacts'; 
export default class ContactManager extends LightningElement {
    // One-way binding example
    greeting = 'Welcome to Contact Manager!';

    // Two-way binding example
    searchKey = '';

    // Apex data binding
    contacts;
    @wire(getContacts)
    wiredContacts({ data, error }) {
        if (data) {
            this.contacts = data;
        }
    }

    // Button action example
    changeGreeting() {
        this.greeting = 'Hello Salesforce Developer!';
    }

    // Two-way binding from input
    handleSearch(event) {
        this.searchKey = event.target.value;
    }

    // Filtered contacts - real-time search
    get filteredContacts() {
        if (!this.contacts) {
            return [];
        }

        return this.contacts.filter(con =>
            con.Name.toLowerCase().includes(this.searchKey.toLowerCase())
        );
    }
}
