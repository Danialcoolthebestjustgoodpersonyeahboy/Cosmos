const fade = document.querySelector(".fade");

document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function(e) {
        e.preventDefault();
        let href = this.getAttribute("href");

        fade.classList.add("active");

        setTimeout(() => {
            window.location.href = href;
        }, 500);
    });
});

window.onload = () => {
    fade.classList.remove("active");
};
/* Вопросы (клик) */
document.querySelectorAll(".qa-card").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("active");
    });
});