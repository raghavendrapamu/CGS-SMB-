public class ContactTriggerHandler {

    public static void contactNumber(List<Contact> conList) {

        for (Contact con : conList) {

            // 1. Check empty or null
            if (String.isBlank(con.Phone)) {
                con.Phone.addError('Phone Number is required');
                continue;
            }

            // 2. Remove spaces, +, -, etc.
            String phone = con.Phone.replaceAll('[^0-9]', '');

            // 3. Handle Indian country code (91)
            if (phone.startsWith('91') && phone.length() == 12) {
                phone = phone.substring(2); // remove country code
            }
            
            // 4. Validate exact 10 digits
            if (phone.length() != 10) {
                con.Phone.addError('Phone Number must contain exactly 10 digits');
                continue;
            }

            // 5. Ensure only Indian numbers
            if (!phone.startsWith('6') &&
                !phone.startsWith('7') &&
                !phone.startsWith('8') &&
                !phone.startsWith('9')) {

                con.Phone.addError('Only valid Indian mobile numbers are allowed');
                continue;
            }

            // Optional: save cleaned phone back
            con.Phone = phone;

            System.debug('Valid Indian phone number: ' + phone);
        }
    }
}
