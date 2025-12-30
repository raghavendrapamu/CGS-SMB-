public class AccountScheduler implements Schedulable {

    public void execute(SchedulableContext sc) {
        Database.executeBatch(new AccountBatch(), 10);
    }
}
