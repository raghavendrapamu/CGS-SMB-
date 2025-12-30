import { LightningElement } from 'lwc';

export default class Registration extends LightningElement {
    firstName = 'null';
    lastName = 'null';
    email = 'null';
    CompanyName = 'null';
    PhoneNumber = 'null';
    handleFirstNameChange(event) {
        this.firstName = event.target.value;
    }

    handleLastNameChange(event) {
        this.lastName = event.target.value;
    }

    handleEmailChange(event) {
        this.email = event.target.value;
    }
    handleCompanyNameChange(event) {
        this.CompanyName = event.target.value;
    }
    handlePhoneNumberChange(event) {
        this.PhoneNumber = event.target.value;
        if (this.PhoneNumber.length !== 10) {
            alert('Please enter a valid 10-digit phone number.');
        }
    }

    handleRegister() {
        // Registration logic goes here
        console.log(`Registering user: ${this.firstName} ${this.lastName}, Email: ${this.email}`);

    }
}