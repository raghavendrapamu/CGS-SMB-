public class AccountEmailSender {

    public static void sendAccountCreationEmail(List<Account> accList) {

        List<Messaging.SingleEmailMessage> emails = new List<Messaging.SingleEmailMessage>();

        for (Account acc : accList) {

            if (!String.isBlank(acc.Email)) {

                Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
                mail.setToAddresses(new String[] { acc.Email });
                mail.setSubject('Account Created Successfully');
                mail.setPlainTextBody(
                    'Hello ' + acc.Name + ',\n\n' +
                    'Your account has been created successfully.\n\n' +
                    'Thank you!'
                );

                emails.add(mail);
            }
        }

        if (!emails.isEmpty()) {
            Messaging.sendEmail(emails);
        }
    }
}