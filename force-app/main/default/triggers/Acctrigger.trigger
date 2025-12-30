trigger Acctrigger on Account (after insert,after update) {
    if(Trigger.isAfter && (Trigger.isInsert || Trigger.isUpdate)){
         AccEmailHandler.sendEmailOnAccountCreate(Trigger.new);
    }
}