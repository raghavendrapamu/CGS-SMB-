trigger AccounTrigger on Account (before insert, before update) {
    accountTriggerHandler.updateReatings(Trigger.new);

}