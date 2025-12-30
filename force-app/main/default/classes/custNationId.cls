public class custNationId {
    public static void custmorNationalId(List<Customer__c> custList) {
        for(Customer__c cust : custList) {
            if(String.isBlank(cust.National_ID__c)) {
                cust.National_ID__c.addError('National ID is required');
                continue;
            }
            String natId = cust.National_ID__c.replaceAll('[^0-9A-Za-z]', '');
            if(natId.length() != 12) {
                cust.National_ID__c.addError('National ID must be exactly 12 characters long');
                continue;
            }
            if(!Pattern.matches('^[A-Za-z0-9]{12}$', natId)) {
                cust.National_ID__c.addError('National ID must contain only alphanumeric characters');
                continue;
            }
        }

    }
}