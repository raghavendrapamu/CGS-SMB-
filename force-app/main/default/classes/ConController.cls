public with sharing class ConController {
    
     @AuraEnabled(cacheable=true)
    public static List<Contact> getContacts() {
        return [
            SELECT Id, Name, Phone, Email
            FROM Contact
            LIMIT 20
        ];
    }


    }