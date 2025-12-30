trigger ContactEmailTrigger on Contact (before insert) {

    ContactEmailSender.sendAccountCreationEmail([SELECT Id, Email FROM Contact WHERE Id IN :Trigger.new]);
}