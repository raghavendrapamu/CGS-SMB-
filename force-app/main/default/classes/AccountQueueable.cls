public class AccountQueueable implements Queueable {

    private List<Id> accIds;

    public AccountQueueable(List<Id> accIds) {
        this.accIds = accIds;
    }

    public void execute(QueueableContext context) {

        List<Account> accList = [
            SELECT Id, Industry
            FROM Account
            WHERE Id IN :accIds
        ];

        for (Account acc : accList) {
            acc.Industry = 'IT';
        }
        update accList;
    }
}
