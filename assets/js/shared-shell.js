document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("bamMenuToggle");
    const drawer = document.getElementById("bamNavigationDrawer");
    const overlay = document.getElementById("bamMenuOverlay");
    const close = document.getElementById("bamMenuClose");
    const search = document.getElementById("bamMenuSearch");
    const links = [...document.querySelectorAll("#bamMainNavigation .nav-link")];
    const navigation = document.getElementById("bamMainNavigation");
    let previousFocus = null;
    let noResults = null;

    if (navigation) {
        noResults = document.createElement("p");
        noResults.className = "bam-menu-no-results";
        noResults.textContent = "No matching pages found.";
        noResults.setAttribute("role", "status");
        noResults.hidden = true;
        navigation.insertAdjacentElement("afterend", noResults);
    }

    const closeMenu = (restoreFocus = true) => {
        drawer?.classList.remove("active");
        overlay?.classList.remove("active");
        toggle?.setAttribute("aria-expanded", "false");
        drawer?.setAttribute("aria-hidden", "true");
        document.body.classList.remove("bam-menu-open");
        if (restoreFocus && previousFocus) previousFocus.focus();
    };

    const openMenu = () => {
        previousFocus = document.activeElement;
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
        if (!drawer?.classList.contains("active")) return;
        if (event.key === "Escape") {
            closeMenu();
            return;
        }
        if (event.key !== "Tab") return;
        const focusable = [...drawer.querySelectorAll(
            'a[href]:not([hidden]),button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])'
        )].filter(element => element.getClientRects().length > 0);
        if (!focusable.length) {
            event.preventDefault();
            return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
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
        let visibleCount = 0;
        links.forEach(link => {
            link.hidden = !link.textContent.toLocaleLowerCase().includes(query);
            if (!link.hidden) visibleCount++;
        });
        if (noResults) noResults.hidden = !query || visibleCount > 0;
    });

    document.querySelectorAll(".bam-current-year").forEach(node => {
        node.textContent = String(new Date().getFullYear());
    });
});