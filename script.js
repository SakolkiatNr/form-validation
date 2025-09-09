const email = document.getElementById('mail');
const form = document.querySelector('form');
const emailError = document.querySelector('#mail + .error');

email.addEventListener("input", () => {


})

form.addEventListener('submit', (event) => {


})

function showError() {
    if (email.validity.valueMissing) {
        // if input is empty
        emailError.textContent = 'Bro you gotta enter an email $$$';
    } else if (email.validity.typeMismatch) {
        // If it's not email format
        emailError.textContent = 'Entered value need to be an email';
    } else if (email.validity.tooShort) {
        // If input is too short
        emailError.textContent = `Email should be at least ${email.minLength} characters; you entered ${email.value.length}`;
    }

    // add active class
    emailError.className = 'error active';
}