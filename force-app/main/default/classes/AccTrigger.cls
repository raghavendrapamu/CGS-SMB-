public class AccTrigger {
    public static void AccountNumbrTrigger(List<Account> accList) {
        for (Account acc : accList) {

            // 1. Check empty or null
            if (String.isBlank(acc.Phone)) {
                acc.Phone.addError('Phone Number is required');
                continue;
            }

            // 2. Remove spaces, +, -, etc.
            String phone = acc.Phone.replaceAll('[^0-9]', '');

            // 3. Handle Indian country code (91)
            if (phone.startsWith('91') && phone.length() == 12) {
                phone = phone.substring(2); // remove country code
            }
            
            // 4. Validate exact 10 digits
            if (phone.length() != 10) {
                acc.Phone.addError('Phone Number must contain exactly 10 digits');
                continue;
            }

            // 5. Ensure only Indian numbers
            if (!phone.startsWith('6') &&
                !phone.startsWith('7') &&
                !phone.startsWith('8') &&
                !phone.startsWith('9')) {

                acc.Phone.addError('Only valid Indian mobile numbers are allowed');
                continue;
            }

            // Optional: save cleaned phone back
            acc.Phone = phone;

            System.debug('Valid Indian phone number: ' + phone);
        }

    }
}