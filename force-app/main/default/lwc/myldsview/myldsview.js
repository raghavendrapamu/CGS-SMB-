import { LightningElement,api } from 'lwc';

export default class Myldsview extends LightningElement {
    @api recordId;
    get noId(){
        return !this.recordId;
    }

}