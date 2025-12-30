import { api, LightningElement } from 'lwc';

export default class LdsView extends LightningElement {
    @api recordId;
    get noId() {
        return !this.recordId;
    }
}