// Greeting
const hour = new Date().getHours();
const greeting = document.getElementById("greeting");

if (greeting) {
    if (hour < 12) {
        greeting.innerHTML = "Good Morning!";
    } else if (hour < 18) {
        greeting.innerHTML = "Good Afternoon!";
    } else {
        greeting.innerHTML = "Good Evening!";
    }
}

// Button
function showMessage() {
    document.getElementById("message").innerHTML =
        "Thank you for visiting my website!";
}

// Contact Form Validation
function validateForm() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("Please fill in all fields.");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}