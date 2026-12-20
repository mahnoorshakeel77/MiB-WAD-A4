// Sort the signed-in user's database-backed lookbook by date, time or skill.
document.addEventListener("DOMContentLoaded", async function () {
    const sortLooks = document.getElementById("sort-looks");
    const container = document.querySelector(".looks-container");
    const count = document.querySelector(".saved-count");
    const status = document.getElementById("looks-status");

    // Original Assignment 3 examples remain available as inspiration,
    // but are separate from the user's actual saved looks.
    const inspiration = document.getElementById("look-inspiration");
    for (const card of container.querySelectorAll(".look-card")) {
        const info = card.querySelector(".look-info");
        for (const p of info.querySelectorAll("p")) {
            if (p.textContent.startsWith("Date saved:")) p.remove();
        }
        inspiration.appendChild(card);
    }
    if (!await MiB.load(status)) return;

    function personalCard(look) {
        const card = document.createElement("details");
        card.className = "look-card";
        const summary = document.createElement("summary");
        MiB.appendText(summary, "span", look.title, "look-name");
        MiB.appendText(summary, "span", MiB.levels[look.level - 1],
            "look-level " + MiB.levels[look.level - 1].toLowerCase());
        const info = document.createElement("div");
        info.className = "look-info";
        MiB.appendText(info, "p", "Saved " + look.date + " · " + look.source);
        MiB.renderGuide(info, look);
        const button = MiB.appendText(info, "button", "Remove from lookbook", "small-btn");
        button.type = "button";
        button.addEventListener("click", function () {
            MiB.run(button, status, async function () {
                await MiB.remove("looks", look.id);
                render();
                MiB.status(status, "Look removed.");
            });
        });
        card.appendChild(summary);
        card.appendChild(info);
        return card;
    }
    function render() {
        const looks = MiB.read("looks", []).slice();
        const sort = sortLooks.value;
        if (sort === "newest") looks.sort((a, b) => new Date(b.date) - new Date(a.date));
        else if (sort === "oldest") looks.sort((a, b) => new Date(a.date) - new Date(b.date));
        else if (sort === "shortest") looks.sort((a, b) => a.time - b.time);
        else if (sort === "longest") looks.sort((a, b) => b.time - a.time);
        else if (sort === "beginner") looks.sort((a, b) => a.level - b.level);
        else if (sort === "advanced") looks.sort((a, b) => b.level - a.level);
        container.innerHTML = "";
        count.textContent = looks.length + " looks saved";
        for (const look of looks) container.appendChild(personalCard(look));
        if (!looks.length) MiB.appendText(container, "p", "Your lookbook is empty. Save a look from Analyze, Recreate or Style.");
    }
    sortLooks.addEventListener("change", render);
    render();
});
