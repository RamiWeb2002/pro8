// Get HTML Elements

const form = document.getElementById("registrationForm");

const password = document.getElementById("password");

const togglePassword = document.getElementById("togglePassword");

const message = document.getElementById("message");


// Show and Hide Password

togglePassword.addEventListener("click", function() {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.textContent = "Hide Password";

    } else {

        password.type = "password";

        togglePassword.textContent = "Show Password";

    }

});


// Form Submission

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const age = Number(document.getElementById("age").value);

    const country = document.getElementById("country").value;

    const terms = document.getElementById("terms").checked;


    // Check Name

    if (name.length < 3) {

        message.textContent = "Name must contain at least 3 characters";

        message.style.color = "red";

        return;
    }


    // Check Password

    if (password.value.length < 6) {

        message.textContent = "Password must be at least 6 characters";

        message.style.color = "red";

        return;
    }


    // Check Age

    if (!Number.isInteger(age) || age < 1 || age > 120) {

        message.textContent = "Please enter a valid age";

        message.style.color = "red";

        return;
    }


    // Check Country

    if (country === "") {

        message.textContent = "Please select your country";

        message.style.color = "red";

        return;
    }


    // Check Terms

    if (!terms) {

        message.textContent = "You must agree to the terms";

        message.style.color = "red";

        return;
    }


    // Success Message

    message.textContent = "Registration Successful! Welcome " + name;

    message.style.color = "green";

});