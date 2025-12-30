import { LightningElement } from 'lwc';

export default class ParentComponent extends LightningElement {
    parentMessage = 'Nothing sent yet';

    sendData() {
        this.parentMessage = 'Hello Child! Button clicked at ' + new Date().toLocaleTimeString();
    }
}
