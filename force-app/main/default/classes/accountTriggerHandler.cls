public class accountTriggerHandler {
    public static void updateReating(List<Account> accList){
        accList = [SELECT Id, Name, AnnualRevenue, Rating FROM Account];
        for ( Account acc:accList) {
            if (acc.AnnualRevenue > 1000000) {
                acc.Rating = 'Hot';
            } else if (acc.AnnualRevenue > 500000) {
                acc.Rating = 'Warm';
            } else {
                acc.Rating = 'Cold';
                
            }
            
        }
    }

    
}