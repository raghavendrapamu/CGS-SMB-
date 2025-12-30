trigger custNationIdTrigger on Customer__c (before insert,before update,after insert) {
    custNationId.custmorNationalId(Trigger.new);

}