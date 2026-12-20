//home page option cards dynamically rendered
document.addEventListener("DOMContentLoaded", async function () {
const homePageOptions = [  //array of objs for each option card with 4 components/properties
    {
        title: "Analyze my Selfies",
        image: "../../assets/images/analyze selfies img.png",
        alt: "Analyze Selfies",
        link: "analyze_page.html"
    },
    {
        title: "Recreate a Look",
        image: "../../assets/images/recreate look img.jpg",
        alt: "Recreate Look",
        link: "recreate_page.html"
    },
    {
        title: "Style my Event/Outfit",
        image: "../../assets/images/style img.png",
        alt: "Style my Event/Outfit",
        link: "style_page.html"
    },
    {
        title: "Add my Products",
        image: "../../assets/images/add products img.png",
        alt: "Add Products",
        link: "add_products_page.html"
    },
    {
        title: "Share my Preferences",
        image: "../../assets/images/share preferences img.png",
        alt: "Share Preferences",
        link: "share_preferences_page.html"
    }
];

// Load the account from MongoDB before displaying the greeting.
const welcome = document.querySelector("#welcome-section .main-heading");
if (!await MiB.load(welcome)) return;
const profile = MiB.read("profile", {});
const preferences = MiB.read("preferences", {});
document.querySelector("#welcome-section .main-heading").textContent =
    "Welcome, " + (preferences.preferredName || profile.name || "Muse") + " ♡";

const optionContainer = document.querySelector(".option-cards"); //selects class option-cards from index.css
if (optionContainer) {  //checks if optionContainer exists
homePageOptions.forEach(function(option) {  //loops through each item in homePageOptions array and calls the function for each

    const card = document.createElement("article"); //creates article element for each option card
    card.classList.add("option-card");   //assigns it to class option-card (for styling)
    const anchor = document.createElement("a"); //creates anchor element for each option card
    anchor.href = option.link;  //assigns destination using current option's link property
    const image = document.createElement("img"); //creates image element for each option card
    image.src = option.image;
    image.alt = option.alt;   //assigns alt text using current option's alt property
    const heading = document.createElement("h3"); //creates heading element for each option card
    heading.textContent = option.title;  //assigns text content using current option's title property

    anchor.appendChild(image);
    anchor.appendChild(heading);  //<a><img><h3></h3></a>
    card.appendChild(anchor);    //<article><a><img><h3></h3></a></article>
    optionContainer.appendChild(card); //<div class="option-cards"><article><a><img><h3></h3></a></article></div>

});
}
});
