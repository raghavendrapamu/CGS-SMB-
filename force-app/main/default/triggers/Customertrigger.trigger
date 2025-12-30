trigger CustomerTrigger on Customer__c (before insert) {

    if(Trigger.isBefore && Trigger.isInsert){
        CustomerTriggerHelper.customerPhone(Trigger.new);
    }

}