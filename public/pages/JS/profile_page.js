document.addEventListener("DOMContentLoaded", async function () {
    const form = document.getElementById("profile-form");
    const status = document.getElementById("profile-status");
    if (!await MiB.load(status)) {
        for (const button of document.querySelectorAll("main button")) button.disabled = true;
        return;
    }
    function renderProfile() {
        const profile = MiB.read("profile", {});
        document.getElementById("profile-name").textContent = profile.name;
        document.getElementById("profile-account").textContent = "@" + profile.username + " · " + profile.contact;
        form.elements.displayName.value = profile.name;
        document.getElementById("profile-note").textContent = MiB.read("looks", []).length +
            " personal looks · " + MiB.read("vault", []).length + " vault products · " +
            MiB.read("wishlist", []).length + " wished-for products";
    }
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = form.elements.displayName.value.trim();
        if (!/^[A-Za-z][A-Za-z .'-]{0,59}$/.test(name)) return MiB.status(status, "Enter a valid name.", true);
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.update("profile", { name });
            renderProfile();
            MiB.status(status, "Profile updated.");
        });
    });
    document.getElementById("sign-out").addEventListener("click", function () {
        MiB.run(this, status, async function () {
            await MiB.request("logout", "POST");
            window.location.href = MiB.url("index.html");
        });
    });
    document.getElementById("clear-data").addEventListener("click", function () {
        if (!window.confirm("Permanently delete your account, preferences, vault, wishlist and looks? This cannot be undone.")) return;
        MiB.run(this, status, async function () {
            await MiB.request("account", "DELETE");
            window.location.href = MiB.url("index.html");
        });
    });
    renderProfile();
});
