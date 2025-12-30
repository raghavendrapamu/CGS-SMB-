trigger PolicyTrigger on Policy__c (after insert, after update,after delete,after undelete) {
     PolicyTriggerHandler.run(Trigger.isInsert, Trigger.isUpdate, Trigger.isDelete, Trigger.isUndelete);
     
}