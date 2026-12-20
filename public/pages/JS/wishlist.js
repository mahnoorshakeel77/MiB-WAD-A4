// The original product suggestions remain a catalogue. Only saved products
// belong to the user's wishlist and can be used for personal AI recommendations.
document.addEventListener("DOMContentLoaded", async function () {
    const filter = document.getElementById("category-filter");
    const container = document.querySelector(".products-container");
    const inspiration = document.getElementById("product-inspiration");
    const total = document.querySelector(".wishlist-count");
    const count = document.getElementById("wishlist-count");
    const empty = document.getElementById("no-products");
    const form = document.getElementById("wishlist-add");
    const status = document.getElementById("wish-status");

    for (const category of MiB.categories) {
        const option = MiB.appendText(form.elements.category, "option", category);
        option.value = category;
    }
    for (const card of container.querySelectorAll(".product-card")) {
        inspiration.appendChild(card);
    }
    if (!await MiB.load(status)) { form.querySelector("button[type=submit]").disabled = true; return; }

    for (const card of inspiration.querySelectorAll(".product-card")) {
        const name = card.querySelector(".product-name").textContent.trim();
        const category = card.querySelector(".product-category").textContent.trim();
        const button = MiB.appendText(card.querySelector(".product-info"), "button", "Add to wishlist", "small-btn");
        button.type = "button";
        const feedback = MiB.appendText(card.querySelector(".product-info"), "p", "", "form-status");
        button.addEventListener("click", function () {
            MiB.run(button, feedback, async function () {
                await MiB.add("wishlist", { name, category });
                render();
                MiB.status(feedback, "Product saved.");
            });
        });
    }
    function personalCard(product) {
        const card = document.createElement("details");
        card.className = "product-card";
        const summary = document.createElement("summary");
        MiB.appendText(summary, "span", product.category, "product-category");
        MiB.appendText(summary, "span", product.name, "product-name");
        const info = document.createElement("div");
        info.className = "product-info";
        const button = MiB.appendText(info, "button", "Remove from wishlist", "small-btn");
        button.type = "button";
        button.addEventListener("click", function () {
            MiB.run(button, status, async function () {
                await MiB.remove("wishlist", product.id);
                render();
                MiB.status(status, "Product removed.");
            });
        });
        card.appendChild(summary);
        card.appendChild(info);
        return card;
    }
    function filterProducts() {
        let matching = 0;
        for (const card of container.querySelectorAll(".product-card")) {
            card.hidden = filter.value !== "all" &&
                card.querySelector(".product-category").textContent.trim() !== filter.value;
            if (!card.hidden) matching++;
        }
        let suggestions = 0;
        for (const card of inspiration.querySelectorAll(".product-card")) {
            card.hidden = filter.value !== "all" &&
                card.querySelector(".product-category").textContent.trim() !== filter.value;
            if (!card.hidden) suggestions++;
        }
        count.textContent = matching + " saved products found";
        empty.hidden = matching !== 0;
        document.getElementById("inspiration-empty").hidden = suggestions !== 0;
    }
    function render() {
        const products = MiB.read("wishlist", []);
        total.textContent = products.length + " products saved";
        container.innerHTML = "";
        for (const product of products) container.appendChild(personalCard(product));
        filterProducts();
    }
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = form.elements.name.value.trim();
        const category = form.elements.category.value;
        if (!name) return MiB.status(status, "Enter a product name.", true);
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.add("wishlist", { name, category });
            form.reset();
            filter.value = "all";
            render();
            MiB.status(status, "Product added to your wishlist.");
        });
    });
    filter.addEventListener("change", filterProducts);
    render();
});
