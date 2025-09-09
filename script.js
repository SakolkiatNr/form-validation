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
    emailError.className = "error active";
}

// Country validation
const country = document.getElementById('country');
const countryError = document.querySelector('#country + .error');

function showCountryReq() {
    // show Error when not input country
    if (!country.value) {
        countryError.textContent = 'Please select country';
        countryError.className = "error active";
    } else {
        countryError.textContent = '';
        countryError.className = 'error';
    }
}

country.addEventListener('input', () => {
    showCountryReq();
})

// Postal code validation
const postal = document.getElementById('postal-code');
const postalError = document.querySelector('#postal-code + .error');

function showPostalError() {
    const checkDigit = /\d/;
    const checkLength = /\d{5}/;
    const checkNonDigit = /\D/;

    // Test regex
    // console.log(`check digits: ${checkDigit.test(postal.value)}`);
    // console.log(`check any non-digit: = ${checkNonDigit.test(postal.value)}`)
    // console.log(`check 5 digits = ${checkLength.test(postal.value)}`);

    let digits = checkDigit.test(postal.value);
    let nonDigits = checkNonDigit.test(postal.value);
    let length = checkLength.test(postal.value);

    if (length && digits && !nonDigits) {
        postalError.textContent = '';
        postalError.className = 'error';
        return;
    } else if (digits && !nonDigits) {
        // if digit and length < maxlength
        postalError.textContent = `Postal-code is ${postal.maxLength} digits, you entered ${postal.value.length} digits`;
    } else if (nonDigits){
        // if any non-digits
        postalError.textContent = `Please entered number only`;
    } 
    postalError.classList = 'error active';
}


postal.addEventListener('input', () => {
    showPostalError();
})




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