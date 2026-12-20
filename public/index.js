//Part 1: 1. Dynamic Content Rendering 

//landing page feature cards dynamically rendered
document.addEventListener("DOMContentLoaded", function () { 

    const features = [  //array of objs for each feature card with 4 components/properties
        {
            title: "Analyze my Selfies",
            description: "Share a few selfies and MiB studies your skin tone, undertone, and face shape to find the shades and looks that flatter you most.",
            bulletPoints: [
                "Skin tone and undertone insights",
                "Shade suggestions for your face, eyes, cheeks, and lips",
                "3 to 5 look ideas to choose from"
            ],
            link: "pages/HTML/analyze_page.html"
        },
        {
            title: "Recreate a Look",
            description: "Found a look online that you love? MiB breaks it down into the shades, products, brushes, and techniques needed to make it yours.",
            bulletPoints: [
                "A full breakdown of the look you picked",
                "The right brush and shade for every step",
                "Instructions matched to your skill level"
            ],
            link: "pages/HTML/recreate_page.html"
        },
        {
            title: "Style my Event/Outfit",
            description: "Tell MiB about your outfit, mood, or occasion and get a face that fits the fit, whether it's a themed party, a business meeting, or a casual hangout.",
            bulletPoints: [
                "Looks planned around your outfits, themes, and colours",
                "Ideas for any event, from casual to formal",
                "Step-by-step execution plans"
            ],
            link: "pages/HTML/style_page.html"
        },
        {
            title: "Add my Products",
            description: "Build your very own makeup vault in MiB by listing the products you already own, so our AI can work with what you have.",
            bulletPoints: [
                "A personal list of your makeup collection",
                "Looks created from products you already own",
                "Recommendations that fit your kit"
            ],
            link: "pages/HTML/add_products_page.html"
        },
        {
            title: "Share my Preferences",
            description: "Spill the tea on your makeup choices, from favourite finishes and colours to the level of humidity in your area and the ingredients you avoid, and receive suggestions made for you.",
            bulletPoints: [
                "Your favourite finishes, colours, and styles",
                "Ingredients and products to avoid",
                "Tailored suggestions every single time"
            ],
            link: "pages/HTML/share_preferences_page.html"
        }
    ];

    const featureContainer = document.querySelector(".feature-list"); //selects class feature-list from index.css

    if (featureContainer) {  //checks if featureContainer exists

        features.forEach(function(feature) {  //loops through each item in features array and calls the function for each
            const listItem = document.createElement("li"); //creates li for each feature card
            const article = document.createElement("article"); //creates article element for each feature card
            article.classList.add("feature-detail"); //assigns it to class feature-detail (for styling)
            const heading = document.createElement("h3"); //creates heading element for each feature card
            heading.textContent = feature.title; //assigns text content using current feature's title property
            const paragraph = document.createElement("p"); //creates paragraph element for each feature card
            paragraph.textContent = feature.description; //assigns text content using current feature's description property
            const bulletList = document.createElement("ul"); //creates ul element for each feature card
            feature.bulletPoints.forEach(function(bulletPoint) {  //loops through each item in current feature's points array and calls the function for each
                const bullet = document.createElement("li");
                bullet.textContent = bulletPoint;
                bulletList.appendChild(bullet);
            });
            const link = document.createElement("a"); //creates anchor element for each feature card
            link.href = feature.link;     //assigns destination using current feature's link property
            link.classList.add("feature-link");  //assigns it to class feature-link (for styling)
            link.textContent = "Try it!";  //assigns text content to anchor element
            article.appendChild(heading); //<article><h3></h3></article>
            article.appendChild(paragraph); //<article><h3></h3><p></p></article>
            article.appendChild(bulletList); //<article><h3></h3><p></p><ul></ul></article>
            article.appendChild(link);   //<article><h3></h3><p></p><ul></ul><a></a></article>
            listItem.appendChild(article); //<li><article><h3></h3><p></p><ul></ul><a></a></article></li>
            featureContainer.appendChild(listItem); //<ul class="feature-list"><li><article><h3></h3><p></p><ul></ul><a></a></article></li></ul>

        });

    }

});

// Shared paths: resolve relative to index.js itself, not the page that loaded it.
// This works on local files, Live Server, a GitHub subfolder and Vercel.
// Landing and nested pages use different relative paths.

// Shared frontend helpers. MongoDB is the source of truth; the current
// account data is held in memory only while the page is open.
const MiB = {
    data: {},
    url(path) {
        if (document.body.dataset.page === "landing") return path;
        return "../../" + path;
    },
    async request(path, method = "GET", data) {
        const options = { method: method, credentials: "same-origin" };
        if (method !== "GET") {
            options.headers = { "Content-Type": "application/json" };
            options.body = JSON.stringify(data || {});
        }
        const response = await fetch("/api/" + path, options);
        const result = await response.json();
        if (!response.ok) {
            const error = new Error(result.error || "Request failed.");
            error.status = response.status;
            throw error;
        }
        return result;
    },
    async load(status) {
        // Prevent accidental form submission while account data is loading.
        const controls = document.querySelectorAll("main button[type=submit]");
        for (const button of controls) button.disabled = true;
        try {
            MiB.data = await MiB.request("me");
            for (const button of controls) button.disabled = false;
            return true;
        } catch (error) {
            if (error.status === 401) {
                window.location.href = MiB.url("pages/HTML/login_page.html");
            } else {
                MiB.status(status, error.message || "Could not load your account.", true);
            }
            return false;
        }
    },
    read(key, fallback) {
        return MiB.data[key] || fallback;
    },
    async update(key, value) {
        MiB.data = await MiB.request(key, "PUT", value);
    },
    async add(key, item) {
        MiB.data = await MiB.request(key, "POST", item);
    },
    async remove(key, id) {
        MiB.data = await MiB.request(key + "/" + encodeURIComponent(id), "DELETE");
    },
    status(element, message, isError = false) {
        if (!element) return;
        element.textContent = message;
        element.classList.toggle("error", isError);
    },
    categories: ["Foundation", "Concealer", "Eyeshadow", "Blush", "Mascara", "Eyeliner",
        "Lipstick", "Lip Stain", "Lip Oil", "Loose Powder", "Compact Powder", "Lip Liner", "Setting Spray"],
    levels: ["Beginner", "Intermediate", "Advanced"],
    // Run a request once, prevent repeated submissions and display any error.
    async run(button, status, action) {
        if (button.disabled) return;
        button.disabled = true;
        try {
            await action();
        } catch (error) {
            if (error.status === 401 && !location.pathname.endsWith("login_page.html")) {
                window.location.href = MiB.url("pages/HTML/login_page.html");
            }
            MiB.status(status, error.message || "Request failed. Please try again.", true);
        } finally {
            button.disabled = false;
        }
    },
    imageError(file) {
        if (!file || !/\.(jpg|jpeg|png|webp)$/i.test(file.name) ||
            ["image/jpeg", "image/png", "image/webp"].indexOf(file.type) === -1) {
            return "Choose a JPG, PNG or WebP image.";
        }
        if (file.size > 2 * 1024 * 1024) return "Choose an image smaller than 2 MB.";
        return "";
    },
    preview(file, container) {
        container.innerHTML = "";
        if (file) {
            const name = document.createElement("p");
            name.textContent = file.name;
            container.appendChild(name);
        }
    },
    // FileReader converts actual image bytes to a JSON-compatible base64 string.
    // The backend validates the bytes again and sends them to the model.
    readImage(file) {
        return new Promise(function (resolve, reject) {
            const message = MiB.imageError(file);
            if (message) { reject(new Error(message)); return; }
            const reader = new FileReader();
            reader.onload = function () {
                resolve({ mediaType: file.type, data: reader.result.split(",")[1] });
            };
            reader.onerror = function () { reject(new Error("Could not read the selected image.")); };
            reader.readAsDataURL(file);
        });
    },
    appendText(container, tag, text, className) {
        const element = document.createElement(tag);
        element.textContent = text;
        if (className) element.className = className;
        container.appendChild(element);
        return element;
    },
    // AI data is always inserted as text (never treated as HTML).
    renderGuide(container, look) {
        MiB.appendText(container, "h2", look.title);
        MiB.appendText(container, "p", look.time + " minutes · " + MiB.levels[look.level - 1], "guide-meta");
        MiB.appendText(container, "p", look.description);
        for (const [title, items] of [["Products to use", look.products], ["Brushes and tools", look.brushes]]) {
            MiB.appendText(container, "h3", title);
            const list = document.createElement("ul");
            for (const item of items) MiB.appendText(list, "li", item);
            container.appendChild(list);
        }
        MiB.appendText(container, "h3", "Step-by-step guide");
        const steps = document.createElement("ol");
        steps.className = "guide-steps";
        for (const step of look.steps) {
            const item = document.createElement("li");
            MiB.appendText(item, "strong", step.instruction);
            MiB.appendText(item, "p", "Product: " + step.product);
            MiB.appendText(item, "p", "Brush / tool: " + step.brush);
            MiB.appendText(item, "p", "Technique: " + step.technique);
            steps.appendChild(item);
        }
        container.appendChild(steps);
        MiB.appendText(container, "p", "AI-generated guidance. Check shades, ingredients and product suitability before use.", "preview-notice");
    },
    renderPlan(container, look) {
        container.innerHTML = "";
        MiB.renderGuide(container, look);
        const button = MiB.appendText(container, "button", "Save Look", "main-btns");
        button.type = "button";
        const status = MiB.appendText(container, "p", "", "form-status");
        status.setAttribute("role", "status");
        button.addEventListener("click", async function () {
            await MiB.run(button, status, async function () {
                await MiB.add("looks", look);
                MiB.status(status, "Saved to My Looks.");
                button.textContent = "Saved";
            });
            if (button.textContent === "Saved") button.disabled = true;
        });
        container.hidden = false;
    },
    renderChoices(container, looks) {
        container.innerHTML = "";
        MiB.appendText(container, "h2", "Pick your Muse");
        const cards = document.createElement("div");
        cards.className = "ai-cards";
        const plan = document.createElement("div");
        plan.className = "ai-plan";
        plan.hidden = true;
        for (const look of looks) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "ai-card";
            button.setAttribute("aria-pressed", "false");
            MiB.appendText(button, "strong", look.title);
            MiB.appendText(button, "span", look.time + " min · " + MiB.levels[look.level - 1], "guide-meta");
            MiB.appendText(button, "span", look.description);
            MiB.appendText(button, "span", "View guide", "guide-link");
            button.addEventListener("click", function () {
                for (const card of cards.querySelectorAll("button")) card.setAttribute("aria-pressed", "false");
                button.setAttribute("aria-pressed", "true");
                MiB.renderPlan(plan, look);
            });
            cards.appendChild(button);
        }
        container.appendChild(cards);
        container.appendChild(plan);
        container.hidden = false;
    },
    // Ask for real AI output; old results are hidden on a new submission.
    async generate(form, status, result, mode, payload) {
        if (!form.elements.aiConsent.checked) {
            MiB.status(status, "Please consent to sending your makeup information to Gemini.", true);
            return;
        }
        const button = form.querySelector("button[type=submit]");
        await MiB.run(button, status, async function () {
            result.hidden = true;
            MiB.status(status, "MiB is preparing your look. Please wait...");
            const data = await payload();
            data.consent = true;
            const response = await MiB.request("ai/" + mode, "POST", data);
            if (mode === "recreate") MiB.renderPlan(result, response.looks[0]);
            else MiB.renderChoices(result, response.looks);
            MiB.status(status, mode === "recreate" ? "Your recreation guide is ready." : "Choose a look below.");
        });
    }
};

// Reusable dynamic header/footer and hamburger menu.
document.addEventListener("DOMContentLoaded", function () {
    const header = document.getElementById("site-header");
    const footer = document.getElementById("site-footer");
    const isLanding = document.body.dataset.page === "landing";
    const isEntry = /(?:login|signup)_page\.html$/.test(location.pathname);
    const app = "pages/HTML/";

    function link(text, path) {
        const a = document.createElement("a");
        a.textContent = text;
        a.href = MiB.url(path);
        if (!a.hash && a.pathname === window.location.pathname) {
            a.setAttribute("aria-current", "page");
        }
        return a;
    }

    function logo() {
        const a = link("", "index.html");
        a.className = "logo";
        const image = document.createElement("img");
        image.src = MiB.url("assets/images/MiB (1).png");
        image.alt = "Muse in Beauty";
        a.appendChild(image);
        return a;
    }

    function menu(items) {
        const list = document.createElement("ul");
        for (const [name, path] of items) {
            const item = document.createElement("li");
            item.appendChild(link(name, path));
            list.appendChild(item);
        }
        return list;
    }

    if (header) {
        const nav = document.createElement("nav");
        nav.className = "site-nav";
        nav.setAttribute("aria-label", "Main navigation");
        nav.appendChild(logo());

        const items = isLanding || isEntry ? [
            ["Our Story", "index.html#ourstory"], ["AI Notice", "index.html#ainotice"],
            ["Features", "index.html#features"]
        ] : [
            ["Home", app + "mib_home_page.html"], ["Analyze", app + "analyze_page.html"],
            ["Recreate", app + "recreate_page.html"], ["Style", app + "style_page.html"],
            ["Add Products", app + "add_products_page.html"],
            ["Share Preferences", app + "share_preferences_page.html"],
            ["My Looks", app + "my_looks.html"], ["Wishlist", app + "wishlist.html"]
        ];
        const list = menu(items);
        list.id = "nav-menu";
        nav.appendChild(list);

        // The actual toggle button was missing in the original HTML generator.
        const toggle = document.createElement("button");
        toggle.type = "button";
        toggle.id = "nav-toggle";
        toggle.className = "nav-toggle";
        toggle.textContent = "☰";
        toggle.setAttribute("aria-label", "Open navigation menu");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-controls", "nav-menu");
        nav.appendChild(toggle);

        function setMenu(open) {
            list.classList.toggle("active", open);
            toggle.textContent = open ? "×" : "☰";
            toggle.setAttribute("aria-expanded", String(open));
            toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
        }
        toggle.addEventListener("click", () => setMenu(!list.classList.contains("active")));
        nav.addEventListener("keydown", event => {
            if (event.key === "Escape") { setMenu(false); toggle.focus(); }
        });
        list.addEventListener("click", event => {
            if (event.target.nodeName === "A") setMenu(false);
        });

        if (isLanding || isEntry) {
            const actions = document.createElement("div");
            actions.className = "join-btns";
            actions.appendChild(link("Sign Up", app + "signup_page.html"));
            actions.appendChild(link("Log In", app + "login_page.html"));
            nav.appendChild(actions);
        } else {
            const profile = link("", app + "profile_page.html");
            profile.className = "profile-placeholder";
            profile.setAttribute("aria-label", "My profile");
            const image = document.createElement("img");
            image.src = MiB.url("assets/images/Pink profile placeholder (1).png");
            image.alt = "Profile";
            profile.appendChild(image);
            nav.appendChild(profile);
        }
        header.appendChild(nav);
    }

    if (footer) {
        const nav = document.createElement("nav");
        nav.className = "site-nav";
        nav.setAttribute("aria-label", "Footer navigation");
        nav.appendChild(menu([
            ["About Us", "index.html#ourstory"], ["FAQs", app + "faq_page.html"],
            ["Privacy Policy", app + "privacy_page.html"], ["Contact", app + "contact_page.html"]
        ]));
        const copyright = document.createElement("small");
        copyright.textContent = "© 2026 Muse in Beauty. All rights reserved.";
        footer.appendChild(logo());
        footer.appendChild(nav);
        footer.appendChild(copyright);
    }
});

// Lazy loading using scroll and resize events (Chapter 9).
document.addEventListener("DOMContentLoaded", function () {
    function lazyLoad() {
        const images = document.querySelectorAll("img.lazy");
        for (let img of images) {
            if (img.offsetTop < window.innerHeight + window.pageYOffset) {
                img.src = img.dataset.src;
                img.classList.remove("lazy");
            }
        }
    }
    window.addEventListener("scroll", lazyLoad);
    window.addEventListener("resize", lazyLoad);
    lazyLoad();
});
