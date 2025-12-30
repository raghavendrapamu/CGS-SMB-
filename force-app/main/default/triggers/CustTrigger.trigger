trigger CustTrigger on Customer__c (before insert) {

    if(Trigger.isBefore && Trigger.isInsert){
        CustomerTriggerHelper.customerPhone(Trigger.new);
        CustomerTriggerHelper.customerEmail(Trigger.new);
        CustomerTriggerHelper.customerAddress(Trigger.new);
    }

}