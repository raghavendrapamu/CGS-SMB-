import { LightningElement,api,track,wire } from 'lwc';
import getAccount from '@salesforce/apex/AccountController.getAccount';
export default class DecoratorLWC extends LightningElement {
    @track name='Kasi';
    @track data=[10,20,30,40,50];
    @api recordId;
    @wire(getAccount) wiredaccount;
}