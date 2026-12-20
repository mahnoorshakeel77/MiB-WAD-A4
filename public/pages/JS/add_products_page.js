// Product catalogue: brand -> product type -> product name -> shade options.
document.addEventListener("DOMContentLoaded", async function () {
    const catalogue = {
        "Maybelline": {
            "Foundation": {"Fit Me Matte + Poreless": ["110 Porcelain", "120 Classic Ivory", "128 Warm Nude", "220 Natural Beige", "310 Sun Beige", "330 Toffee"], "Super Stay Active Wear": ["112 Natural Ivory", "220 Natural Beige", "310 Sun Beige"]},
            "Concealer": {"Fit Me Concealer": ["10 Light", "15 Fair", "20 Sand", "25 Medium", "40 Caramel"], "Instant Age Rewind": ["110 Fair", "120 Light", "130 Medium", "140 Honey"]},
            "Mascara": {"Lash Sensational Sky High": ["Very Black", "Brownish Black"], "Lash Sensational": ["Blackest Black", "Very Black"]},
            "Lipstick": {"Super Stay Matte Ink": ["Pioneer", "Lover", "Seductress", "Amazonian"]},
            "Compact Powder": {"Fit Me Matte + Poreless Powder": ["120 Classic Ivory", "220 Natural Beige", "330 Toffee"]}
        },
        "L'Oréal Paris": {
            "Foundation": {"True Match": ["1N", "2N", "3N", "4N", "5N", "6N", "7N"], "Infallible Fresh Wear": ["410 Ivory", "425 Linen", "485 Golden Sun"]},
            "Concealer": {"Infallible Full Wear": ["320 Porcelain", "330 Ivory", "345 Oatmeal", "360 Cashmere"]},
            "Mascara": {"Voluminous Lash Paradise": ["Black", "Blackest Black", "Black Brown"]},
            "Lipstick": {"Colour Riche": ["Fairest Nude", "Saucy Mauve", "British Red"]}
        },
        "Rare Beauty": {
            "Blush": {"Soft Pinch Liquid Blush": ["Hope", "Joy", "Happy", "Bliss", "Grace", "Believe", "Love", "Encourage"]},
            "Foundation": {"Liquid Touch Weightless Foundation": ["170W", "210N", "230N", "280N", "360W", "450N"]},
            "Lip Oil": {"Soft Pinch Tinted Lip Oil": ["Hope", "Joy", "Happy", "Honesty", "Delight", "Serenity"]}
        },
        "MAC": {
            "Foundation": {"Studio Fix Fluid": ["NC15", "NC20", "NC25", "NC30", "NC35", "NC40", "NC45", "NW45"]},
            "Lipstick": {"MACximal Silky Matte": ["Velvet Teddy", "Ruby Woo", "Whirl", "Mehr", "Chili", "Diva"]},
            "Lip Liner": {"Lip Pencil": ["Spice", "Soar", "Whirl", "Cork", "Chestnut", "Stripdown"]},
            "Blush": {"Powder Blush": ["Melba", "Peaches", "Mocha", "Gingerly"]}
        },
        "NARS": {
            "Foundation": {"Light Reflecting Foundation": ["Mont Blanc", "Deauville", "Fiji", "Punjab", "Stromboli", "Syracuse", "Macao"]},
            "Concealer": {"Radiant Creamy Concealer": ["Chantilly", "Vanilla", "Custard", "Ginger", "Caramel", "Amande"]},
            "Blush": {"Powder Blush": ["Orgasm", "Deep Throat", "Dolce Vita", "Exhibit A"]}
        },
        "Huda Beauty": {
            "Foundation": {"FauxFilter Luminous Matte": ["Vanilla 120B", "Custard 220N", "Baklava 340G", "Dulce de Leche 350G", "Gingerbread 430N"]},
            "Loose Powder": {"Easy Bake Loose Powder": ["Sugar Cookie", "Cupcake", "Pound Cake", "Banana Bread", "Kunafa", "Coffee Cake", "Cherry Blossom"]},
            "Eyeshadow": {"Pretty Grunge Palette": ["Palette"], "Nude Obsessions": ["Light", "Medium", "Rich"]},
            "Lipstick": {"Power Bullet Matte": ["Interview", "Wedding Day", "Third Date", "Promotion Day"]}
        },
        "e.l.f.": {
            "Concealer": {"Hydrating Camo Concealer": ["Fair Rose", "Light Sand", "Medium Sand", "Tan Walnut", "Deep Olive"]},
            "Blush": {"Putty Blush": ["Bora Bora", "Turks and Caicos", "Tahiti", "Bali"]},
            "Lip Oil": {"Glow Reviver Lip Oil": ["Pink Quartz", "Rose Envy", "Jam Session", "Honey Talks"]},
            "Setting Spray": {"Stay All Night Micro-Fine Setting Mist": ["No shade / not applicable"]}
        },
        "Fenty Beauty": {
            "Foundation": {"Pro Filt'r Soft Matte": ["100", "150", "185", "240", "290", "330", "385", "420", "450", "498"]},
            "Lip Oil": {"Fenty Treatz Hydrating Lip Oil": ["No shade / not applicable"]},
            "Lipstick": {"Stunna Lip Paint": ["Uncensored", "Unbutton", "Unveil", "Underdawg"]},
            "Loose Powder": {"Pro Filt'r Instant Retouch Setting Powder": ["Butter", "Banana", "Honey", "Hazelnut", "Coffee"]}
        },
        "NYX": {
            "Eyeliner": {"Epic Ink Liner": ["Black", "Brown"]},
            "Lip Liner": {"Slim Lip Pencil": ["Nude Pink", "Peekaboo Neutral", "Mauve", "Brown", "Espresso"]},
            "Lipstick": {"Soft Matte Lip Cream": ["Cannes", "Stockholm", "Abu Dhabi", "Rome", "Copenhagen"]},
            "Setting Spray": {"Makeup Setting Spray": ["Matte Finish", "Dewy Finish"]}
        },
        "Charlotte Tilbury": {
            "Foundation": {"Airbrush Flawless Foundation": ["1 Neutral", "3 Neutral", "5 Neutral", "7 Warm", "10 Warm"]},
            "Lipstick": {"Matte Revolution": ["Pillow Talk", "Pillow Talk Medium", "Walk of No Shame"]},
            "Lip Liner": {"Lip Cheat": ["Pillow Talk", "Iconic Nude", "Foxy Brown"]},
            "Setting Spray": {"Airbrush Flawless Setting Spray": ["No shade / not applicable"]}
        },
        "Makeup by Mario": {
            "Eyeshadow": {"Master Mattes Palette": ["Original", "The Neutrals"], "Ethereal Eyes": ["Original"]},
            "Blush": {"Soft Pop Plumping Blush Veil": ["Barely Blushing", "Rose Crush", "Just Peachy"]},
            "Lipstick": {"Ultra Suede Lipstick": ["Kate", "Erin", "Fanda"]}
        }
    };

    const form = document.getElementById("vault-form");
    const brand = document.getElementById("brand");
    const type = document.getElementById("product-type");
    const product = document.getElementById("product-name");
    const shade = document.getElementById("product-shade");
    const customBrand = document.getElementById("custom-brand");
    const customName = document.getElementById("custom-name");
    const customShade = document.getElementById("custom-shade");
    const quantity = document.getElementById("quantity");
    const finish = document.getElementById("finish");
    const list = document.getElementById("vault-list");
    const status = document.getElementById("vault-status");
    if (!await MiB.load(status)) { form.querySelector("button[type=submit]").disabled = true; return; }

    function addOption(select, label, value) {
        const option = document.createElement("option");
        option.textContent = label;
        option.value = value;
        select.appendChild(option);
    }

    function keys(object) {
        const values = [];
        for (let key in object) values.push(key);
        return values;
    }

    function fillSelect(select, placeholder, values, other) {
        select.innerHTML = "";
        addOption(select, placeholder, "");
        for (let value of values) {
            addOption(select, value, value);
        }
        if (other) addOption(select, "Other (enter manually)", "other");
        select.disabled = false;
    }

    function showCustom(input, show) {
        input.hidden = !show;
        input.disabled = !show;
        if (!show) input.value = "";
    }

    function clearError(field, id) {
        field.classList.remove("invalid");
        document.getElementById(id).textContent = "";
    }

    function resetSelections() {
        fillSelect(brand, "Select a brand", keys(catalogue).sort(), true);
        fillSelect(type, "Select a product type", [], false);
        fillSelect(product, "Select a product", [], false);
        fillSelect(shade, "Select a shade", [], false);
        type.disabled = true;
        product.disabled = true;
        shade.disabled = true;
        showCustom(customBrand, false);
        showCustom(customName, false);
        showCustom(customShade, false);
    }

    // Each dropdown updates the choices in the following dropdown.
    brand.addEventListener("change", function () {
        showCustom(customBrand, brand.value === "other");
        fillSelect(type, "Select a product type", MiB.categories, false);
        type.disabled = brand.value === "";
        type.value = "";
        typeChanged();
        clearError(brand, "brand-error");
    });

    function typeChanged() {
        const brandProducts = catalogue[brand.value] || {};
        const products = brandProducts[type.value] || {};
        fillSelect(product, "Select a product", keys(products), true);
        product.disabled = type.value === "";
        product.value = "";
        productChanged();
        clearError(type, "type-error");
    }

    function productChanged() {
        showCustom(customName, product.value === "other");
        const brandProducts = catalogue[brand.value] || {};
        const products = brandProducts[type.value] || {};
        const shades = products[product.value] || [];
        const options = shades.slice();
        if (options.indexOf("No shade / not applicable") === -1) options.push("No shade / not applicable");
        fillSelect(shade, "Select a shade", options, true);
        shade.disabled = product.value === "";
        shade.value = "";
        showCustom(customShade, false);
        clearError(product, "name-error");
        clearError(shade, "shade-error");
    }

    type.addEventListener("change", typeChanged);
    product.addEventListener("change", productChanged);
    shade.addEventListener("change", function () {
        showCustom(customShade, shade.value === "other");
        clearError(shade, "shade-error");
    });

    function validate(field, id, valid, message) {
        document.getElementById(id).textContent = valid ? "" : message;
        if (valid) field.classList.remove("invalid");
        else field.classList.add("invalid");
        return valid;
    }

    function renderVault() {
        const vault = MiB.read("vault", []);
        list.innerHTML = "";
        document.getElementById("vault-count").textContent = vault.length + (vault.length === 1 ? " product" : " products");
        document.getElementById("vault-empty").hidden = vault.length > 0;
        for (let item of vault) {
            const row = document.createElement("li");
            const details = document.createElement("div");
            const title = document.createElement("strong");
            title.textContent = item.name;
            const meta = document.createElement("p");
            meta.textContent = item.category + (item.quantity ? " · Quantity: " + item.quantity : "") +
                (item.finish ? " · " + item.finish : "") + (item.favorite ? " · ♡ Favourite" : "");
            details.appendChild(title);
            details.appendChild(meta);
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "small-btn";
            remove.textContent = "Remove";
            remove.dataset.id = item.id;
            row.appendChild(details);
            row.appendChild(remove);
            list.appendChild(row);
        }
    }

    // One event listener handles every Remove button in the list.
    list.addEventListener("click", function (event) {
        if (event.target.nodeName !== "BUTTON") return;
        const button = event.target;
        MiB.run(button, status, async function () {
            await MiB.remove("vault", button.dataset.id);
            renderVault();
            MiB.status(status, "Product removed.");
        });
    });

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const chosenBrand = brand.value === "other" ? customBrand.value.trim() : brand.value;
        const chosenProduct = product.value === "other" ? customName.value.trim() : product.value;
        const chosenShade = shade.value === "other" ? customShade.value.trim() : shade.value;
        const textPattern = /^[A-Za-z0-9 .&'’()/#,+-]+$/;
        const validBrand = validate(brand, "brand-error", chosenBrand.length > 0 && textPattern.test(chosenBrand), "Select or enter a valid brand.");
        const validType = validate(type, "type-error", type.value !== "", "Select a product type.");
        const validName = validate(product, "name-error", chosenProduct.length > 0 && textPattern.test(chosenProduct), "Select or enter a valid product.");
        const validShade = validate(shade, "shade-error", chosenShade.length > 0 && textPattern.test(chosenShade), "Select or enter a valid shade.");
        const count = Number(quantity.value);
        const validQuantity = validate(quantity, "quantity-error", quantity.value !== "" && count >= 1 && count <= 50 && count % 1 === 0, "Enter a whole number from 1 to 50.");
        const validFinish = validate(finish, "finish-error", finish.value !== "", "Select a finish.");
        if (!validBrand || !validType || !validName || !validShade || !validQuantity || !validFinish) {
            MiB.status(status, "Please correct the highlighted fields.", true);
            return;
        }

        const name = chosenBrand + " " + chosenProduct + " — " + chosenShade;
        const vault = MiB.read("vault", []);
        for (let item of vault) {
            if (item.name.toLowerCase() === name.toLowerCase() && item.category === type.value) {
                MiB.status(status, "This product is already in your vault.", true);
                return;
            }
        }
        MiB.run(form.querySelector("button[type=submit]"), status, async function () {
            await MiB.add("vault", {
                brand: chosenBrand, category: type.value, productName: chosenProduct,
                shade: chosenShade, quantity: count, finish: finish.value,
                favorite: document.getElementById("favorite").checked
            });
            form.reset();
            resetSelections();
            renderVault();
            MiB.status(status, "Product added to your Makeup Vault!");
        });
    });

    resetSelections();
    renderVault();
});
