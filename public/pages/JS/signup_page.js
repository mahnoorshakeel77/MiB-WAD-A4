// Account validation and server-side authentication.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("entry-form");
    const name = document.getElementById("entry-name");
    const username = document.getElementById("entry-username");
    const password = document.getElementById("entry-password");
    const contact = document.getElementById("entry-contact");
    const status = document.getElementById("entry-status");

    function validate(field, id, valid, message) {
        document.getElementById(id).textContent = valid ? "" : message;
        if (valid) field.classList.remove("invalid");
        else field.classList.add("invalid");
        return valid;
    }
    function validateName() {
        return validate(name, "name-error", /^[A-Za-z][A-Za-z .'-]{1,59}$/.test(name.value.trim()), "Enter your full name using letters.");
    }
    function validateUsername() {
        return validate(username, "username-error", /^[A-Za-z0-9_]{3,24}$/.test(username.value.trim()), "Use 3–24 letters, numbers or underscores.");
    }
    function validatePassword() {
        return validate(password, "password-error", password.value.length >= 8 && password.value.length <= 100, "Enter at least 8 characters.");
    }
    function validateContact() {
        const value = contact.value.trim();
        const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^03\d{9}$/.test(value);
        return validate(contact, "contact-error", valid, "Enter a valid email or Pakistani mobile number.");
    }
    name.addEventListener("blur", validateName);
    username.addEventListener("blur", validateUsername);
    password.addEventListener("blur", validatePassword);
    contact.addEventListener("blur", validateContact);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const n = validateName();
        const u = validateUsername();
        const p = validatePassword();
        const c = validateContact();
        if (!n || !u || !p || !c) {
            MiB.status(status, "Please correct the highlighted fields.", true);
            return;
        }
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.request("signup", "POST", {
                name: name.value.trim(), username: username.value.trim(),
                password: password.value, contact: contact.value.trim()
            });
            form.reset();
            window.location.href = "login_page.html?registered=1";
        });
    });
});
