public class CustomerTriggerHelper {
    public static void customerPhone(List<Customer__c> customers) {
        for (Customer__c cust : customers) {
            if (cust.Phone_Number__c != null && cust.Phone_Number__c.length() > 10) {
                cust.Phone_Number__c = cust.Phone_Number__c.substring(0, 10);
            }else {
                cust.Phone_Number__c.addError('Phone number must be at least 10 characters long.');
            }
        }
    }

    public static void customerEmail(List<Customer__c> customers) {
        for (Customer__c cust : customers) {
            if (cust.Email__c != null && !cust.Email__c.contains('@')) {
                cust.Email__c.addError('Email must contain an "@" symbol.');
                
            }
        }
    }
    public static void customerAddress(List<Customer__c> customers) {
        for (Customer__c cust : customers) {
            if (cust.Address__c != null && cust.Address__c.length() < 5) {
                cust.Address__c.addError('Address must be at least 5 characters long.');
            }
        }
    }
}