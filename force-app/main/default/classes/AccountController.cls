public class AccountController {
    public Account acc { get; set; }

    // Constructor
    public AccountController() {
        acc = new Account();
    }

    // Save Account
    public void saveAccount() {
        insert acc;
    }
}