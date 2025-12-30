import {api, LightningElement, wire } from 'lwc';

export default class DataBindingLwc extends LightningElement {
    persionNmae='Kasi';
    woekingCompany='null';
    companyAddress='null';
    companyPhone='null';
    clickButtonLable='null';
    constructor(){
        super();
        console.log('Constructor Called',this.woekingCompany);
        console.log('before Working Company',this.woekingCompany);
        this.workingCompany='Salesforce';
        console.log('After Working Company',this.woekingCompany);
    }
    connectedCallback(){
        console.log('connectedCallback Called');
        console.log('Before Company Address',this.companyAddress);
        this.companyAddress='Hyderabad';
        console.log('After Company Address',this.companyAddress);
        
    }
    disconnectedCallback(){
        console.log('disconnectedCallback Called');
    }
    renderedCallback(){
        console.log('renderedCallback Called');
    }
    getPhoneFunction(){
        console.log('Get Phone Function Called');
        this.companyPhone='9988776655';
    }
    getButtonLabel(event){
            console.log('Butten Clicked fromButtonLabel');
            this.clickButtonLable=event.target.label;
    }


}