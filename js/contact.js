
/* ==================================
   FRAMEFLOW - CONTACT FORM
   Using jQuery
================================== */

$(document).ready(function () {

    $("#contact-form").submit(function (event) {

        event.preventDefault();

        // Get form values
        let name = $("#name").val().trim();
        let email = $("#email").val().trim();
        let subject = $("#subject").val().trim();
        let message = $("#message").val().trim();

        // Check if fields are empty
        if (
            name === "" ||
            email === "" ||
            subject === "" ||
            message === ""
        ) {

            $("#form-feedback")
                .removeClass("success")
                .addClass("error")
                .text("Please fill in all fields.");

            return;
        }

        // Validate email
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            $("#form-feedback")
                .removeClass("success")
                .addClass("error")
                .text("Please enter a valid email address.");

            return;
        }

        // Display success message
        $("#form-feedback")
            .removeClass("error")
            .addClass("success")
            .text("Your message has been submitted successfully!");

        // Clear the form
        $("#contact-form")[0].reset();

    });

});
