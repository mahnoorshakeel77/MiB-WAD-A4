document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("recreate-form");
    const file = document.getElementById("muse-file");
    const status = document.getElementById("recreate-status");
    const result = document.getElementById("recreate-result");
    if (!await MiB.load(status)) { form.querySelector("button[type=submit]").disabled = true; return; }

    document.getElementById("upload-muse").addEventListener("click", () => file.click());
    file.addEventListener("change", function () {
        const error = MiB.imageError(file.files[0]);
        if (error) file.value = "";
        MiB.preview(file.files[0], document.getElementById("muse-preview"));
        result.hidden = true;
        MiB.status(status, error || "Inspiration photo ready.", Boolean(error));
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const error = MiB.imageError(file.files[0]);
        if (error) return MiB.status(status, error, true);
        MiB.generate(form, status, result, "recreate", async function () {
            return {
                image: await MiB.readImage(file.files[0]), notes: form.elements.notes.value.trim(),
                vault: form.elements.vault.checked, preferences: form.elements.preferences.checked,
                suggest: form.elements.suggest.checked
            };
        });
    });
});
