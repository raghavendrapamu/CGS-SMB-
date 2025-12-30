trigger ContactTriggerEmail on Contact (before insert) {

    Set<Id> accountIds = new Set<Id>();

    for (Contact con : Trigger.new) {
        if (con.AccountId != null) {
            accountIds.add(con.AccountId);
        }
    }

    if (!accountIds.isEmpty()) {
        List<Account> accList = [
            SELECT Id
            FROM Account
            WHERE Id IN :accountIds
        ];

        ContactEmailSender.sendAccountCreationEmail(accList);
    }
}