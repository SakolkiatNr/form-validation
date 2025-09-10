const form = document.querySelector('form');
const email = document.getElementById('mail');
const emailError = document.querySelector('#mail + .error');

function addPassedClass(element) {
    element.classList.add('passed');
    element.classList.remove('error');
}

function removePassedClass(element) {
    element.classList.remove('passed');
    element.classList.add('error');
}

// Email validation
email.addEventListener("input", () => {
    showError();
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
    } else {
        emailError.textContent = '';
        emailError.className = 'error';
        addPassedClass(email);
        return true;
    }

    removePassedClass(email);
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
        removePassedClass(country);
    } else {
        countryError.textContent = '';
        countryError.className = 'error';
        addPassedClass(country);
        return true;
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
        addPassedClass(postal);
        return true;
    } else if (digits && !nonDigits) {
        // if digit and length < maxlength
        postalError.textContent = `Postal-code is ${postal.maxLength} digits, you entered ${postal.value.length} digits`;
    } else if (nonDigits){
        // if any non-digits
        postalError.textContent = `Please entered number only`;
    } else {
        postalError.textContent = `gimme your postal-code plz`;
    }
    postalError.classList = 'error active';
    removePassedClass(postal);
}

postal.addEventListener('input', () => {
    showPostalError();
    console.log(postal.validity);
});


// Password validation
const pw = document.getElementById('password');
const cfPw = document.getElementById('cf-password');
const pwError = document.querySelector('#password + .error');
const cfPwError = document.querySelector('#cf-password + .error');

function showPasswordError() {
    // show requirement
    pwError.style.display = 'block';

    // patterns
    const checkLength = /[a-zA-Z0-9]{8}/;
    const checkOneUpper = /[A-Z]{1,}/;
    const checkOneLower = /[a-z]{1,}/;
    const checkOneDigit = /[0-9]{1,}/;
    const checkSpace = /\s/;

    // regex
    const space = checkSpace.test(pw.value);
    const length = checkLength.test(pw.value);
    const digit = checkOneDigit.test(pw.value);
    const upper = checkOneUpper.test(pw.value);
    const lower = checkOneLower.test(pw.value);

    const lengthMsg = document.querySelector('.error .length');
    const uppperLowerMsg = document.querySelector('.error .upper-lower');
    const numberMsg = document.querySelector('.error .number');
    const spaceMsg = document.querySelector('.error .space') ;

    // dynamic message display
    if (upper && lower) {
        uppperLowerMsg.classList.add('passed');
    } else {
        uppperLowerMsg.classList.remove('passed');
    }

    toggleMessage(digit, numberMsg);
    toggleMessage(!space, spaceMsg);
    toggleMessage(length, lengthMsg);
    removePassedClass(pw);
    // hide display when the requirements are met
    if (upper && lower && digit && length && !space) {
        pwError.style.display = 'none';
        addPassedClass(pw);
        return true;
    }
}

function toggleMessage(regex, messageElement) {
    if (regex) {
        messageElement.classList.add('passed');
    } else {
        messageElement.classList.remove('passed');
    }
}

// Confirm password validation
function showCfPasswordError() {

    if (cfPw.value === '') {
        cfPwError.textContent = 'Please confirm your password';
    } else if (pw.value !== cfPw.value) {
        cfPwError.textContent = 'Password do not match';
    } else {
        cfPwError.textContent = ``;
        addPassedClass(cfPw);
        return true;
    }
    removePassedClass(cfPw);
}

cfPw.addEventListener('input', () => {
    showCfPasswordError();
})

pw.addEventListener('input', () => {
    showPasswordError();
});


// Submit 
form.addEventListener('submit', (event) => {
    // if email field is invalid
    if (!showError()) {
        event.preventDefault();
    }

    if (!showCountryReq()) {
        event.preventDefault();
    }

    if (!showPostalError()) {
        event.preventDefault();
    }

    if (!showPasswordError()) {
        event.preventDefault();
    }

    if (!showCfPasswordError()) {
        event.preventDefault();
    }

    if (showError() &&
        showCountryReq() &&
        showPostalError() &&
        showPasswordError() &&
        showCfPasswordError()) {
            alert('Hooray!');
        }
});