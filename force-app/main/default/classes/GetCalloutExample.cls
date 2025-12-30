public class GetCalloutExample {
    public void getAccountDetails() {
        Http http = new Http();
        HttpRequest request = new HttpRequest();

        request.setEndpoint('https://jsonplaceholder.typicode.com/users/1');
        request.setMethod('GET');

        HttpResponse response = http.send(request);

        System.debug('STATUS: ' + response.getStatusCode());
        System.debug('BODY: ' + response.getBody());
    }
}
