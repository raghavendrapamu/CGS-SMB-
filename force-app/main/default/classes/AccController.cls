public with sharing class AccController {
    
     @AuraEnabled(cacheable=true)
    public static List<Account>
    getAccountData() {
        return [
            SELECT Id, Name, Phone
            FROM Account
            ORDER BY Name
            LIMIT 20
        ];

    }
}