// Keep only one FAQ expanded at a time.
document.addEventListener("DOMContentLoaded", function () {
    const questions = document.querySelectorAll("main details");
    questions.forEach(question => question.addEventListener("toggle", function () {
        if (question.open) questions.forEach(other => { if (other !== question) other.open = false; });
    }));
});
