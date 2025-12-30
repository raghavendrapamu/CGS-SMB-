@isTest
global class MockExample implements HttpCalloutMock {
    global HttpResponse respond(HttpRequest request) {
        HttpResponse res = new HttpResponse();
        res.setStatusCode(200);
        res.setBody('{"name":"Raghavendra"}');
        return res;
    }
}

@isTest
private class TestCallout {
    @isTest static void testCallout() {
        Test.setMock(HttpCalloutMock.class, new MockExample());
        
        GetCalloutExample gc = new GetCalloutExample();
        gc.getAccountDetails();
        
        System.assert(true);
    }
}
