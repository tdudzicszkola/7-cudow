const menu = document.querySelector("#main-nav");
const toggle = document.querySelector(".menu-toggle");

toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen);
});

