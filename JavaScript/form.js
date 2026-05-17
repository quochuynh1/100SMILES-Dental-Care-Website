function validateForm() {
    var fname = document.forms["myForm"]["fname"].value;
    var lname = document.forms["myForm"]["lname"].value;
    var email = document.forms["myForm"]["email"].value;
    var phone = document.forms["myForm"]["phone"].value;
    if  (fname == "") {
        alert("Name must be filled out");
        return false;
    }
    if  (lname == "") {
        alert("Last name must be filled out");
        return false;
    }
    if (email == "") {
        alert("Email must be filled out");
        return false;
    } 
    if  (phone == "") {
        alert("Phone must be filled out");
        return false;
    } 
}