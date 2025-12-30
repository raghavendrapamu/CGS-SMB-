public class ContactEmailSender {

    public static void sendAccountCreationEmail(List<Account> accList) {

        List<Contact> conList = [
            SELECT Email, AccountId
            FROM Contact
            WHERE AccountId IN :accList
        ];

        List<Messaging.SingleEmailMessage> emails = new List<Messaging.SingleEmailMessage>();

        for (Contact con : conList) {
            if (!String.isBlank(con.Email)) {

                Messaging.SingleEmailMessage mail = new Messaging.SingleEmailMessage();
                mail.setToAddresses(new String[] { con.Email });
                mail.setSubject('Account Created Successfully');
                mail.setPlainTextBody(
                    'Hello,\n\nYour account has been created successfully.\n\nThank you.'
                );

                emails.add(mail);
            }
        }

        if (!emails.isEmpty()) {
            Messaging.sendEmail(emails);
        }
    }
}
