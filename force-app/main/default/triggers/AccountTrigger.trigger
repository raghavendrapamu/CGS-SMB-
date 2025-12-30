trigger AccountTrigger on Account (after insert) {
    if(Trigger.isAfter && Trigger.isInsert){
        AccountEmailHandler.sendEmailOnAccountCreate(Trigger.new);
    }
}
