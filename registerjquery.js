"use strict";

$(document).ready(() => {
    // Regular Expression for basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    /**
     * Handles Form Validation
     */
    const processEntries = (evt) => {
    evt.preventDefault(); 
    //  Prevent form submission to allow for validation and output display

    let isValid = true;

    // Get values
    const email = $("#email_address").val().trim();
    const phone = $("#phone").val().trim();
    const country = $("#country").val();
    const terms = $("#terms").is(":checked");

    // Get password values
    const password1 = $("input[name='password']").val().trim();
    const password2 = $("input[name='confirm_password']").val().trim();

    // Clear previous output and error messages
    $("#form_output").empty();

    // EMAIL
    if (email === "") {
        $("#email_error").text("This field is required.");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        $("#email_error").text("Please enter a valid email address.");
        isValid = false;
    } else {
        $("#email_error").text("");
    }

    // PHONE
    if (phone === "") {
        $("#phone_error").text("This field is required.");
        isValid = false;
    } else {
        $("#phone_error").text("");
    }

    // COUNTRY
    if (country === "") {
        $("#country_error").text("Please select a country.");
        isValid = false;
    } else {
        $("#country_error").text("");
    }

    // TERMS
    if (!terms) {
        $("#terms_error").text("This box must be checked.");
        isValid = false;
    } else {
        $("#terms_error").text("");
    }

    // PASSWORDS
    if (password1 === "" || password2 === "") {
        $("#form_output").append("<p>Passwords cannot be empty.</p>");
        isValid = false;
    } else if (password1 !== password2) {
        $("#form_output").append("<p>Passwords do NOT match.</p>");
        isValid = false;
    } else {
        $("#form_output").append("<p>Passwords match ✅</p>");
    }

    // If all validations pass, display the email in the output area
    if (isValid) {
        $("#form_output").append("<p>Email: " + email + "</p>");
    }
};

    /**
     * Resets the form and clears error messages
     */
    const resetForm = () => {
        // Use [0] to access the native DOM element to use the reset() method
        
        // Clear all error message spans
        $("#email_error").text("");
        $("#phone_error").text("");
        $("#country_error").text("");
        $("#terms_error").text("");

        // Move focus back to the first field
        $("#email_address").focus();
    };

    // --- Event Handlers ---
    $("#register").on("click", (evt) => processEntries(evt));
    $("#reset_form").on("click", resetForm);

    // Initial focus on load
    $("#email_address").focus();
});