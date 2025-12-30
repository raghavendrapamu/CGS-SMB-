trigger ContactTrigger on Contact (before insert, before update) {
    ContactTriggerHandler.contactNumber(Trigger.new);
}
