public class ContactFutureHandler {

    @future
    public static void updateContactIndustry(Set<Id> contactIds) {
        List<Contact> contactList = [
            SELECT Id, Industry 
            FROM Contact 
            WHERE Id IN :contactIds
        ];

        for (Contact con : contactList) {
            if (con.Industry == null) {
                con.Industry = 'Unknown';
            }
        }

        update contactList;
    }
}
