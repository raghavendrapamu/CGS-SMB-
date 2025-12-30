public with sharing class AccountObj {
    public accountPhoneNumber() {
        if (this.Phone != null) {
            this.Phone = this.Phone.replaceAll('[^0-9]', '');
            
        }

    }
}