public  class AccountTriggerHand {

    public  static void populateAccountType(List<Account> newAccList){

        for(Account acc: newAccList){

            if(acc.Industry != null && acc.Industry == 'Media'){
                acc.Rating = 'Hot';
            }
        }
    }
}