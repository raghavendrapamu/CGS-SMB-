@RestResource(urlMapping='/Accountrcb/*')
global class Accountrcb {
    @HttpGet
    global static List<Account> getTopAccounts(){
        List<Account> accList =[SELECT Id,Name,industry,rating FROM Account];
        return accList;
    }
}
