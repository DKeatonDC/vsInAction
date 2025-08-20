import { LightningElement } from 'lwc';
import { createRecord } from 'lightning/uiRecordApi';
import CONTACT_OBJECT from '@salesforce/schema/Contact';
import ACCOUNT_OBJECT from '@salesforce/schema/Account';
import CONTACT_FIRSTNAME_FIELD from '@salesforce/schema/Contact.FirstName';
import CONTACT_LASTNAME_FIELD from '@salesforce/schema/Contact.LastName';
import ACCOUNT_NAME_FIELD from '@salesforce/schema/Account.Name';
import ACCOUNT_PHONE_FIELD from '@salesforce/schema/Account.Phone';
import CONTACT_PHONE_FIELD from  '@salesforce/schema/Contact.Phone';   
import CONTACT_STREET_FIELD from '@salesforce/schema/Contact.MailingStreet';
import ACCOUNT_STREET_FIELD from '@salesforce/schema/Account.BillingStreet';    

export default class Uiapi extends LightningElement {
    forminput = {};
    name = '';
    firstName = '';
    lastName = '';
    phone = '';
    street = '';
    accountBox;
    accountId;
    contctId;
//All of the above variables need to be createdd  because their 
// values wil be set by the functions below.

changehandler = (event) => {
//This function is used to pass the "change event" from each
//field on the lightning page to the one of the variables 
//created above.  It looks at the "name" of each lightning
//input field to determine which variable to update. 
    if(event.target.name == 'AccountBox'){ 
 this.accountBox = event.target.checked;}
    if(event.target.name == 'Phone'){
        this.phone = event.target.value;
    }
        if(event.target.name == 'Street'){
        this.street = event.target.value;
    }
    if(event.target.name == 'FirstName'){ 
 this.firstName = event.target.value;
 console.log(this.firstName);
}
    if(event.target.name == 'LastName'){ 
 this.lastName = event.target.value;
}
    if(event.target.name == 'Name'){ 
 this.name = event.target.value;
}
}

    createRecord() {
        if (this.accountBox) 
            //this tests to see if accountBox is equal to true.
        //if it is, then an account will be created, otherwise,
        //it will createa contact.
    {
            console.log('test');
            const fields = {};
            console.log(this.name);
            fields[ACCOUNT_NAME_FIELD.fieldApiName] = this.name;
            console.log(fields[ACCOUNT_NAME_FIELD.fieldApiName]);
            fields[ACCOUNT_PHONE_FIELD.fieldApiName] = this.phone;
            fields[ACCOUNT_STREET_FIELD.fieldApiName] = this.street;
            const recordInput = { apiName: ACCOUNT_OBJECT.objectApiName, fields };
            createRecord(recordInput).then(account => {
            console.log('createrecord:'+ JSON.stringify(account));
            this.accountId = account.id;
            console.log('Record created with id:', this.accountId);
        })
        .catch(error => {
            console.log('Error', error.body.message);
        });
        } else {
            const fields = {};
            fields[CONTACT_FIRSTNAME_FIELD.fieldApiName] = this.firstName;
            fields[CONTACT_LASTNAME_FIELD.fieldApiName] = this.lastName;
            fields[CONTACT_PHONE_FIELD.fieldApiName] = this.phone;
            fields[CONTACT_STREET_FIELD.fieldApiName] = this.street;
            const recordInput = { apiName: CONTACT_OBJECT.objectApiName, fields }
            createRecord(recordInput).then(contact => {
            console.log('createrecord:'+ JSON.stringify(contact));
            this.contactId = contact.id;
            console.log('Record created with id:', this.contactId);
        })
        .catch(error => {
            console.log('Error', error.body.message);
        });
}}}