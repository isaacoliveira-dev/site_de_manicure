const button = document.getElementById("mensagem");
const text = document.getElementById("texto-agendamento");
const menu = document.querySelector(".menu");
const links = document.querySelector(".links");

button.addEventListener("click", () => {
    text.hidden = !text.hidden;
});

menu.addEventListener("click", () => {
    const aberto = links.classList.toggle("aberto");
    menu.setAttribute("aria-expanded", String(aberto));
});

links.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        links.classList.remove("aberto");
        menu.setAttribute("aria-expanded", "false");
    });
});
