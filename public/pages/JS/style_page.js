document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("style-form");
    const file = document.getElementById("outfit-file");
    const status = document.getElementById("style-status");
    const result = document.getElementById("style-result");
    if (!await MiB.load(status)) { form.querySelector("button[type=submit]").disabled = true; return; }

    file.addEventListener("change", function () {
        const error = file.files.length ? MiB.imageError(file.files[0]) : "";
        if (error) file.value = "";
        MiB.preview(file.files[0], document.getElementById("outfit-preview"));
        result.hidden = true;
        MiB.status(status, error || (file.files.length ? "Outfit photo ready." : ""), Boolean(error));
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.elements.time.value) return MiB.status(status, "Choose an event time.", true);
        if (!form.elements.occasion.value && !form.elements.outfit.value.trim() &&
            !form.elements.theme.value.trim() && !file.files.length) {
            return MiB.status(status, "Enter an occasion, outfit or theme, or upload a photo.", true);
        }
        MiB.generate(form, status, result, "style", async function () {
            const data = {
                occasion: form.elements.occasion.value, outfit: form.elements.outfit.value.trim(),
                time: form.elements.time.value, theme: form.elements.theme.value.trim()
            };
            if (file.files.length) data.image = await MiB.readImage(file.files[0]);
            return data;
        });
    });
});
