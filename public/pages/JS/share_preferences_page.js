// Wait for the form inputs before querying them.
document.addEventListener("DOMContentLoaded", async function () {
//Part 3: Individual Form Validation

const form = document.getElementById("preferencesForm");
if (!form) return;
const status = document.getElementById("errors"); //store form elem by its id
if (!await MiB.load(status)) { form.querySelector("button[type=submit]").disabled = true; return; }
//store all input fields by their ids
const preferredName = document.getElementById("preferredName"); 
const altEmail = document.getElementById("altEmail");
const altPhone = document.getElementById("altPhone");
const age = document.getElementById("age");
const region = document.getElementById("region");
//select all makeup style checkboxes
const makeupStyles = document.querySelectorAll(
    "input[name=makeupStyle]"
);
//select all skin type checkboxes
const skinTypes = document.querySelectorAll(
    "input[name=skinType]"
);

//func with input field, HTML elem with error, and message as parameters to display error
function showError(field, errorElement, message) {

    field.setAttribute("aria-invalid", "true");
    field.classList.add("invalid"); //add invalid class to input field
    field.classList.remove("valid"); //remove valid class from input field

    errorElement.textContent = message; //display error message in HTML element

}

//func with input field and HTML elem with error as parameters to display success after correct input
function showSuccess(field, errorElement) {

    field.setAttribute("aria-invalid", "false");
    field.classList.remove("invalid");
    field.classList.add("valid");

    errorElement.textContent = "";

}

//preferred name validation
function validateName() {
    const namePattern = /^[A-Za-z\s'-]+$/; //allows letters, spaces, hyphens, and apostrophes
    const nameValue = preferredName.value.trim(); //trim whitespaces from input value
    const error = document.getElementById("nameError"); //get HTML element to display error message

    if (nameValue === "") { //check if input is empty

        showError(preferredName, error,
            "Please enter your preferred name."); //display error message

        return false; //return false to indicate validation failed

    }

    if (!namePattern.test(nameValue)) {  //check if input does not match the pattern
 
        showError(preferredName, error,
            "Name must not contain numbers or other special characters."); //display error message

        return false; //return false to indicate validation failed

    }

    showSuccess(preferredName, error);  //display success message

    return true; //return true to indicate validation passed

}

//alternative email validation
function validateEmail() {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //one or more char other than whitespace or @, followed by @, followed by one or more char other than whitespace or @, followed by ., followed by one or more char other than whitespace or @
    const emailValue = altEmail.value.trim();  //trim whitespaces from input value
    const error = document.getElementById("emailError"); //select error msg elem

    //since email is alt, empty accepted
    if (emailValue === "") {

        showSuccess(altEmail, error);

        return true;

    }
    //if email does not match pattern
    if (!emailPattern.test(emailValue)) {

        showError(altEmail, error,
            "Please enter a valid email address."); //display error message

        return false; //return false to indicate validation failed

    }

    showSuccess(altEmail, error);  //otherwise success

    return true; //validation passed

}

//alternative phone validation
function validatePhone() {
    const phonePattern = /^03\d{9}$/;  //start with 03, then any digit 0-9, but exactly 9 more
    const phoneValue = altPhone.value.trim(); 
    const error = document.getElementById("phoneError");

    //empty accepted
    if (phoneValue === "") {

        showSuccess(altPhone, error);

        return true;

    }

    if (!phonePattern.test(phoneValue)) {

        showError(altPhone, error,
            "Enter a valid Pakistani number (03XXXXXXXXX).");

        return false;

    }

    showSuccess(altPhone, error);

    return true;

}

//age validation
function validateAge() {
    const ageValue = Number(age.value);
    const error = document.getElementById("ageError");
    //empty not accepted
    if (age.value === "") {

        showError(age, error, "Please enter your age.");

        return false;

    }
    //must not be less than 13 or over 100
    if (ageValue % 1 !== 0 || ageValue < 13 || ageValue > 100) {

        showError(age, error,
            "Age must be a whole number between 13 and 100.");

        return false;

    }

    showSuccess(age, error);

    return true;

}

//validate makeup style checkboxes
function validateStyle() {

    let selected = false;

    for (let style of makeupStyles) {

        if (style.checked) {
            selected = true;
        }

    }

    const error = document.getElementById("styleError");

    const group = makeupStyles[0].parentElement.parentElement;

    if (!selected) {

        group.classList.add("invalid");

        error.textContent = "Please select at least one makeup style.";

        return false;

    }

    group.classList.remove("invalid");

    error.textContent = "";

    return true;

}

//validate skin type checkboxes
function validateSkin() {

    let selected = false;

    for (let skin of skinTypes) {

        if (skin.checked) {

            selected = true;

        }

    }

    const error = document.getElementById("skinError");

    const group = skinTypes[0].parentElement.parentElement;

    if (!selected) {

        group.classList.add("invalid");

        error.textContent = "Please select at least one skin type.";

        return false;

    }

    group.classList.remove("invalid");

    error.textContent = "";

    return true;

}

//validate region
function validateRegion() {

    const error = document.getElementById("regionError");

    if (region.value === "") {

        region.classList.add("invalid");
        region.classList.remove("valid");

        error.textContent = "Please select your region.";

        return false;

    }

    region.classList.remove("invalid");
    region.classList.add("valid");

    error.textContent = "";

    return true;

}

//focus and blur events
function setBackground(e) {

    if (e.type === "focus") {

        e.target.style.backgroundColor = "#ffe3ef";

    }

    else if (e.type === "blur") {

        e.target.style.backgroundColor = "#fffafd";

    }

}

//select text inputs, number input and dropdown
const fields = document.querySelectorAll(
    "input[type=text], input[type=number], select"
);

//add focus and blur event listeners
for (let field of fields) {

    field.addEventListener("focus", setBackground);

    field.addEventListener("blur", setBackground);

}

//validate fields when the user leaves them
preferredName.addEventListener("blur", validateName);
altEmail.addEventListener("blur", validateEmail);
altPhone.addEventListener("blur", validatePhone);
age.addEventListener("blur", validateAge);
region.addEventListener("blur", validateRegion);

//change events:

//makeup style checkboxes
for (let style of makeupStyles) {

    style.addEventListener("change", validateStyle);

}

//skin type checkboxes
for (let skin of skinTypes) {

    skin.addEventListener("change", validateSkin);

}

//region dropdown
region.addEventListener("change", validateRegion);

//form submission:

form.addEventListener("submit", function(e) {

    //stop normal form submission
    e.preventDefault();

    //run all validation functions
    const nameValid = validateName();
    const emailValid = validateEmail();
    const phoneValid = validatePhone();
    const ageValid = validateAge();
    const styleValid = validateStyle();
    const skinValid = validateSkin();
    const regionValid = validateRegion();

    //check whether every field is valid
    if (
        nameValid &&
        emailValid &&
        phoneValid &&
        ageValid &&
        styleValid &&
        skinValid &&
        regionValid
    ) {

        const preferences = { makeupStyle: [], skinType: [] };
        for (let field of form.elements) {
            if (field.name && field.type !== "checkbox") preferences[field.name] = field.value;
        }
        for (let style of makeupStyles) {
            if (style.checked) preferences.makeupStyle.push(style.value);
        }
        for (let skin of skinTypes) {
            if (skin.checked) preferences.skinType.push(skin.value);
        }
        preferences.preferredName = preferredName.value.trim();
        preferences.altEmail = altEmail.value.trim();
        preferences.altPhone = altPhone.value.trim();
        preferences.age = Number(age.value);
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.update("preferences", preferences);
            MiB.status(status, "Your preferences have been saved for your MiB Muse!");
        });

    }

    else {

        MiB.status(status, "Please correct the highlighted fields before submitting.", true);
        const first = form.querySelector(".invalid");
        if (first) {
            if (first.nodeName === "INPUT" || first.nodeName === "SELECT") first.focus();
            else if (first.querySelector("input")) first.querySelector("input").focus();
        }

    }

});

// Restore the previously saved values when the user returns.
const savedPreferences = MiB.read("preferences", {});
for (const field of form.elements) {
    if (!field.name || !(field.name in savedPreferences)) continue;
    if (field.type === "checkbox") {
        field.checked = savedPreferences[field.name].indexOf(field.value) !== -1;
    } else {
        field.value = savedPreferences[field.name];
    }
}
});
