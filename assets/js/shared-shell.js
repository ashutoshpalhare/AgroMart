document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("bamMenuToggle");
    const drawer = document.getElementById("bamNavigationDrawer");
    const overlay = document.getElementById("bamMenuOverlay");
    const close = document.getElementById("bamMenuClose");
    const search = document.getElementById("bamMenuSearch");
    const links = [...document.querySelectorAll("#bamMainNavigation .nav-link")];

    const closeMenu = () => {
        drawer?.classList.remove("active");
        overlay?.classList.remove("active");
        toggle?.setAttribute("aria-expanded", "false");
        drawer?.setAttribute("aria-hidden", "true");
        document.body.classList.remove("bam-menu-open");
    };

    const openMenu = () => {
        drawer?.classList.add("active");
        overlay?.classList.add("active");
        toggle?.setAttribute("aria-expanded", "true");
        drawer?.setAttribute("aria-hidden", "false");
        document.body.classList.add("bam-menu-open");
        search?.focus({ preventScroll: true });
    };

    toggle?.addEventListener("click", () => {
        drawer?.classList.contains("active") ? closeMenu() : openMenu();
    });
    close?.addEventListener("click", closeMenu);
    overlay?.addEventListener("click", closeMenu);
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeMenu();
    });

    links.forEach(link => {
        const target = new URL(link.href, window.location.href);
        const currentPath = window.location.pathname.replace(/\/$/, "/index.html");
        const targetPath = target.pathname.replace(/\/$/, "/index.html");
        if (currentPath === targetPath) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
        link.addEventListener("click", closeMenu);
    });

    search?.addEventListener("input", () => {
        const query = search.value.trim().toLocaleLowerCase();
        links.forEach(link => {
            link.hidden = !link.textContent.toLocaleLowerCase().includes(query);
        });
    });

    document.querySelectorAll(".bam-current-year").forEach(node => {
        node.textContent = String(new Date().getFullYear());
    });
});