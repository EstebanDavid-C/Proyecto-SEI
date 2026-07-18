const sidebar = document.querySelector<HTMLElement>("#sidebar");
const sidebarToggle = document.querySelector<HTMLButtonElement>("[data-sidebar-toggle]");

sidebarToggle?.addEventListener("click", () => {
    const isOpen = sidebar?.classList.toggle("is-open") ?? false;
    sidebarToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll<HTMLElement>("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
});

const dateElement = document.querySelector<HTMLElement>("[data-current-date]");
if (dateElement) {
    dateElement.textContent = new Intl.DateTimeFormat("es-GT", {
        weekday: "long",
        day: "numeric",
        month: "long"
    }).format(new Date());
}
