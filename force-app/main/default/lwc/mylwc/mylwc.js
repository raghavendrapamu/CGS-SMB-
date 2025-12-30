import { LightningElement } from 'lwc';

export default class Mylwc extends LightningElement {
    Name='null';
    company='Salesforce';
    Phone='null';
    handleChange(event){
        this.Name=event.target.value;
    }
    handleClick(){
        alert('Hello '+this.Name+' from '+this.company);
    }
    handleClickPhone(){
        alert('Hello '+this.Name+' your phone number is '+this.Phone);
    }
    handleChangePhone(event){
        this.Phone=event.target.value;
    }
}                                               