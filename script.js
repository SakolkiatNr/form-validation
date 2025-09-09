const form = document.querySelector('form');
const email = document.getElementById('mail');
const emailError = document.querySelector('#mail + .error');


// Email validation
email.addEventListener("input", () => {
    if (email.validity.valid) {
        emailError.textContent = '';
        emailError.className = 'error';
    } else {
        // show error 
        showError();
    }
});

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
}




// Country validation
const country = document.getElementById('country');
const countryError = document.querySelector('#country + .error');

function showCountryReq() {
    // show Error when not input country
    if (!country.value) {
        countryError.textContent = 'Please select country';
    } else {
        countryError.textContent = '';
    }
}

country.addEventListener('input', () => {
    showCountryReq();
})

// Postal code validation

// Password validation


// Submit 
form.addEventListener('submit', (event) => {
    // if email field is invalid
    if (!email.validity.valid) {
        // display error
        showError();

        // prevent submission
        event.preventDefault();
    }

    if (!country.valid) {
        showCountryReq();
        event.preventDefault();
    }

    // alert('good job');
});