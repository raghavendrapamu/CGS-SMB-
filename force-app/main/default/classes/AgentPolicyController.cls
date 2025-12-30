public with sharing class AgentPolicyController {

    @AuraEnabled(cacheable=true)
    public static List<PolicyWrapper> getAgentCustomerPolicies(Id agentId) {
        List<PolicyWrapper> result = new List<PolicyWrapper>();

        List<Customer__c> customers = [
            SELECT Id, Name,
                (SELECT Name, Premium_Amount__c, Policy_End_Date__c_c FROM Policy__c)
            FROM Customer__c
            WHERE Agent_Details__c = :agentId
        ];

        for (Customer__c cust : customers) {
            for (Policy__c pol : cust.Policy__c) {
                result.add(new PolicyWrapper(
                    cust.Name,
                    pol.Name,
                    pol.Premium_Amount__c,
                    pol.Policy_End_Date__c
                ));
            }
        }
        return result;
    }

    public class PolicyWrapper {
        @AuraEnabled public String customerName;
        @AuraEnabled public String policyName;
        @AuraEnabled public Decimal premiumAmount;
        @AuraEnabled public Date nextDueDate;

        public PolicyWrapper(String cName, String pName, Decimal premium, Date due) {
            customerName = cName;
            policyName = pName;
            premiumAmount = premium;
            nextDueDate = due;
        }
    }
}
