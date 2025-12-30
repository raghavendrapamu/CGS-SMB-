public with sharing class ContactController {

    @AuraEnabled(cacheable=true)
    public static List<Contact> getTwentyContacts() {
        return [
            SELECT Id, Name, Phone, Email
            FROM Contact
            ORDER BY CreatedDate DESC
            LIMIT 20
        ];
    }
}
