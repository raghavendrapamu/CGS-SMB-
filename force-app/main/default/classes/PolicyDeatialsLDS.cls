public with sharing class PolicyDeatialsLDS {
    @AuraEnabled(cacheable=true)
    public static Policy__c getPolicyDetails(Id PolicyId){ 
        return [SELECT Policy_ID__c,
                        Policy_Number__c,
                        Policy_Status__c,
                        Policy_End_Date__c,
                        Premium_Amount__c
                FROM Policy__c
                WHERE Id = :PolicyId
                LIMIT 1];

    }
}