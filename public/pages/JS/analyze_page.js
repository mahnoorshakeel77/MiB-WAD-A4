document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("analyze-form");
    const upload = document.getElementById("selfies");
    const preview = document.getElementById("selfie-preview");
    const status = document.getElementById("analyze-status");
    const result = document.getElementById("analyze-result");
    const clear = document.getElementById("clear-selfies");
    if (!await MiB.load(status)) { form.querySelector("button[type=submit]").disabled = true; return; }

    upload.addEventListener("change", function () {
        const error = MiB.imageError(upload.files[0]);
        if (error) upload.value = "";
        MiB.preview(upload.files[0], preview);
        clear.hidden = !upload.files.length;
        result.hidden = true;
        MiB.status(status, error || "Photo selected.", Boolean(error));
    });
    clear.addEventListener("click", function () {
        upload.value = "";
        preview.innerHTML = "";
        clear.hidden = true;
        result.hidden = true;
        MiB.status(status, "");
    });
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const error = MiB.imageError(upload.files[0]);
        if (error) return MiB.status(status, error, true);
        MiB.generate(form, status, result, "analyze", async function () {
            const type = document.getElementById("look-type");
            return {
                image: await MiB.readImage(upload.files[0]),
                lookType: type.options[type.selectedIndex].text,
                skill: document.getElementById("skill-level").value,
                skin: document.getElementById("skin-type").value,
                details: document.getElementById("extra-details").value.trim()
            };
        });
    });
});
