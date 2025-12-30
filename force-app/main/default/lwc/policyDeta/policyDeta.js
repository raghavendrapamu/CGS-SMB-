import { LightningElement,wire} from 'lwc';
import getPolicyDetails from '@salesforce/apex/PolicyDeatialsLDS.getPolicyDetails';

export default class PolicyDeta extends LightningElement {
    policyDetails;
    showDetails = false;

    @wire(getPolicyDetails)
    wiredPolicyDetails({ error, data }) {
        if (data) {
            this.policyDetails = data;
        } else if (error) {
            console.error(error);
        }
    }

    handleFetch() {
        this.showDetails = true;     // Show details only when button clicked

    }

}