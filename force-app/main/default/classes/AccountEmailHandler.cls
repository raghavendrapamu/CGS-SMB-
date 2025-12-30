public class AccountEmailHandler {

    public static void sendEmailOnAccountCreate(List<Account> accList){

        List<Messaging.SingleEmailMessage> emails = new List<Messaging.SingleEmailMessage>();

        for(Account acc : accList){

            // Skip if email is missing
            if(String.isBlank(acc.Email)) continue;

            Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
            
            // Send email to account email field
            mail.setToAddresses(new String[]{acc.Email});

            mail.setSubject('Welcome to Our Organization');
            
            mail.setPlainTextBody(
                'Hi ' + acc.Name + ',\n\n' +
                'Your account has been successfully created in our system.\n\n' +
                'Thank you!\nSalesforce Team'
            );

            emails.add(mail);
        }

        if(!emails.isEmpty()){
            Messaging.sendEmail(emails);
        }
    }
}
