public class PostCalloutExample {
    public void createRecord() {
        Http http = new Http();
        HttpRequest request = new HttpRequest();

        request.setEndpoint('https://jsonplaceholder.typicode.com/posts');
        request.setMethod('POST');

        request.setHeader('Content-Type', 'application/json');

        // JSON body
        request.setBody('{"title":"Salesforce","body":"Integration","userId":10}');
        
        HttpResponse response = http.send(request);

        System.debug('STATUS: ' + response.getStatusCode());
        System.debug('BODY: ' + response.getBody());
    }
}
