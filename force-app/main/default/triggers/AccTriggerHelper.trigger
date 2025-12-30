trigger AccTriggerHelper on Account (before insert, after insert) {
    AccTrigger.AccountNumbrTrigger(Trigger.new);

}