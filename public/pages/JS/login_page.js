// Account validation and server-side authentication.
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("entry-form");
    const username = document.getElementById("entry-username");
    const password = document.getElementById("entry-password");
    const status = document.getElementById("entry-status");

    if (location.search === "?registered=1") MiB.status(status, "Account created. Log in with your new username and password.");

    function validate(field, id, valid, message) {
        document.getElementById(id).textContent = valid ? "" : message;
        if (valid) field.classList.remove("invalid");
        else field.classList.add("invalid");
        return valid;
    }
    function validateUsername() {
        return validate(username, "username-error", /^[A-Za-z0-9_]{3,24}$/.test(username.value.trim()), "Enter a valid username.");
    }
    function validatePassword() {
        return validate(password, "password-error", password.value.length >= 8 && password.value.length <= 100, "Enter at least 8 characters.");
    }
    username.addEventListener("blur", validateUsername);
    password.addEventListener("blur", validatePassword);

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const u = validateUsername();
        const p = validatePassword();
        if (!u || !p) return MiB.status(status, "Please correct the highlighted fields.", true);
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.request("login", "POST", {
                username: username.value.trim(), password: password.value
            });
            password.value = "";
            window.location.href = "mib_home_page.html";
        });
    });
});
