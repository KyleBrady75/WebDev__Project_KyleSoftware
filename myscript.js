
document.addEventListener("DOMContentLoaded", function() {

    document.getElementById("contactForm").addEventListener("submit", function(event) {

        event.preventDefault();

        // Get form information
        let fname = document.getElementById("fname").value.trim();
        let lname = document.getElementById("lname").value.trim();
        let email = document.getElementById("email").value.trim();
        let reasons = document.getElementById("reasons").value;
        let message = document.getElementById("message").value.trim();

        // Regex patterns
        let namePattern = /^[a-zA-Z]+$/;
        let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

        // Validate first name
        if (!namePattern.test(fname)) {
            alert("Please enter a valid first name.");
            return;
        }

        // Validate last name
        if (!namePattern.test(lname)) {
            alert("Please enter a valid last name.");
            return;
        }

        // Validate email
        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Validate inquiry
        if (reasons == "") {
            alert("Please select an inquiry.");
            return;
        }

        if (message == "") {
        alert("Please enter a message.");
             return;
        }

        // Display submitted information
        document.body.innerHTML = `
            <h1>Wheels On Fire</h1>
            <h2>Thank you for contacting us!</h2>

            <h3>Your submitted information:</h3>

            <p>First Name: ${fname}</p>
            <p>Last Name: ${lname}</p>
            <p>Email: ${email}</p>
            <p>Inquiry: ${reasons}</p>
            <p>Message: ${message}</p>

            <p>We appreciate your interest in Wheels On Fire!</p>

            <a href="contact.html">Back to Contact Page</a>
        `;

    });

});
