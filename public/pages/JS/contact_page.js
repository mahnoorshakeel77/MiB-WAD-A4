document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contact-form");
    const feedback = document.getElementById("feedback");
    const status = document.getElementById("contact-status");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const message = feedback.value.trim();
        if (!message) return MiB.status(status, "Enter feedback first.", true);
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.request("feedback", "POST", { message });
            form.reset();
            MiB.status(status, "Thank you! Your feedback has been submitted.");
        });
    });
});
