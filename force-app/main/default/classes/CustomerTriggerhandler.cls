public class CustomerTriggerhandler {
    public static void customerPhoneNum(list<Customer__c> custList) {
        //checking for phone number field empty or not
        for (Customer__c cust : custList) {
            if(String.isBlank(cust.Phone_Number__c)) {
                cust.Phone_Number__c.addError('Phone Number is required');
                continue;

            }
            //removing unwanted characters from phone number
            String phone= cust.Phone_Number__c.replaceAll('[^0-9]','');
            //handling country code for India
            if(phone.startsWith('91') && phone.length()==12) {
                phone=phone.substring(2); //removing country code
            }
            //validating exact 10 digits
            if(phone.length()!=10) {
                cust.Phone_Number__c.addError('Phone Number must contain exactly 10 digits');
                continue;
            }
            //ensuring only Indian numbers
            if(!phone.startsWith('6') &&
               !phone.startsWith('7') &&
               !phone.startsWith('8') &&
               !phone.startsWith('9')) {
                cust.Phone_Number__c.addError('Only valid Indian mobile numbers are allowed');
                continue; 
            }


        }

    }
}
