// DECLARING VARIABLES

let submitButton = document.querySelector("#submit-button");
let fullname = document.querySelector("#fullname");
let email = document.querySelector("#email");
let message = document.querySelector("#message");

// EMAIL REGEX
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// FUNCTION
function validateForm() {

    // EMPTY BUCKETS
    let data = {};
    let errors = [];


    // FULL NAME
    if (fullname.value.trim() !== "") {

        data.fullname = fullname.value;

    } else {

        errors.push("Full name is required.");

    }


    // EMAIL
    if (email.value.trim() !== "") {

        if (emailPattern.test(email.value)) {

            data.email = email.value;

        } else {

            errors.push("Email format is invalid.");

        }

    } else {

        errors.push("Email is required.");

    }


    // MESSAGE
    if (message.value.trim() !== "") {

        data.message = message.value;

    } else {

        errors.push("Message is required.");

    }


    // FEEDBACK / ERRORS
    if (errors.length > 0) {

        console.log("Form Errors:");
        console.log(errors);

    } else {

        console.log("Form Submitted Successfully");
        console.log(data);

        // CLEAR TEXT FIELDS
        fullname.value = "";
        email.value = "";
        message.value = "";

    }

}


// REGISTER CLICK EVENT
submitButton.addEventListener("click", validateForm);
