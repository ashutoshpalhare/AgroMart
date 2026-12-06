
/* =====================================================
   BHOSALE AGRO MART - FRANCHISE PAGE
   PART 1 - MODEL DATA + POPUP SYSTEM
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* ================================================
       ELEMENTS
    ================================================ */

    const body = document.body;

    const header = document.getElementById("fpHeader");

    const menuToggle = document.getElementById("fpMenuToggle");

    const navigation = document.getElementById("fpNavigation");

    const modelsModal = document.getElementById("franchiseModelsModal");

    const detailsModal = document.getElementById("modelDetailsModal");

    const visionModal = document.getElementById("visionModal");

    /* ================================================
       FRANCHISE MODEL INFORMATION
    ================================================ */

    const franchiseModels = {

        district: {
            label: "District Franchise",
            title: "District Partner",
            description:
                "Build a strong agricultural business presence across your district. Connect with farmers, retailers and agricultural communities while developing a wider business network.",

            image:
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",

            highlights: [
                "Opportunity to develop a district-level network",
                "Connect with farmers and agricultural retailers",
                "Explore multiple agriculture-related business categories",
                "Build long-term business relationships"
            ]
        },

        taluka: {
            label: "Taluka Franchise",
            title: "Taluka Partner",
            description:
                "Create a strong local business network across your taluka. Work closely with farmers, local retailers and agricultural communities to expand access to agricultural products and services.",

            image:
                "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1100&q=85",

            highlights: [
                "Develop a local taluka-level business network",
                "Build relationships with nearby farmers",
                "Explore local agricultural market opportunities",
                "Grow through community connections"
            ]
        },

        village: {
            label: "Village Franchise",
            title: "Village Partner",
            description:
                "Become a local agricultural business partner and connect directly with your village farming community. Help make agricultural products and services more accessible to local farmers.",

            image:
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",

            highlights: [
                "Build a village-level business presence",
                "Connect directly with local farmers",
                "Support access to agricultural products",
                "Develop a trusted local business identity"
            ]
        }

    };

    /* ================================================
       MODAL OPEN FUNCTION
    ================================================ */

    function openModal(modal) {

        if (!modal) return;

        closeAllModals();

        modal.classList.add("show");

        body.classList.add("fp-modal-open");

        modal.setAttribute("aria-hidden", "false");

        const closeButton = modal.querySelector(
            "[data-close-modal]"
        );

        if (closeButton) {
            setTimeout(function () {
                closeButton.focus();
            }, 100);
        }
    }

    /* ================================================
       MODAL CLOSE FUNCTION
    ================================================ */

    function closeModal(modal) {

        if (!modal) return;

        modal.classList.remove("show");

        modal.setAttribute("aria-hidden", "true");

        if (!document.querySelector(".fp-modal-overlay.show")) {
            body.classList.remove("fp-modal-open");
        }
    }

    /* ================================================
       CLOSE ALL MODALS
    ================================================ */

    function closeAllModals() {

        document.querySelectorAll(".fp-modal-overlay.show")
            .forEach(function (modal) {

                modal.classList.remove("show");

                modal.setAttribute("aria-hidden", "true");

            });

        body.classList.remove("fp-modal-open");
    }

    /* ================================================
       OPEN POPUP BUTTONS
    ================================================ */

    document.addEventListener("click", function (event) {

        const openButton = event.target.closest(
            "[data-open-modal]"
        );

        if (!openButton) return;

        const modalId = openButton.getAttribute(
            "data-open-modal"
        );

        const targetModal = document.getElementById(modalId);

        if (targetModal) {

            event.preventDefault();

            openModal(targetModal);

        }

    });

    /* ================================================
       CLOSE BUTTONS
    ================================================ */

    document.addEventListener("click", function (event) {

        const closeButton = event.target.closest(
            "[data-close-modal]"
        );

        if (!closeButton) return;

        const modal = closeButton.closest(
            ".fp-modal-overlay"
        );

        if (modal) {
            closeModal(modal);
        }

    });

    /* ================================================
       CLOSE WHEN BACKDROP IS CLICKED
    ================================================ */

    document.querySelectorAll(".fp-modal-overlay")
        .forEach(function (modal) {

            modal.addEventListener("click", function (event) {

                if (event.target === modal) {
                    closeModal(modal);
                }

            });

        });

    /* ================================================
       ESCAPE KEY CLOSE
    ================================================ */

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeAllModals();
        }

    });

    /* ================================================
       INITIAL MODAL STATE
    ================================================ */

    document.querySelectorAll(".fp-modal-overlay")
        .forEach(function (modal) {

            modal.classList.remove("show");

            modal.setAttribute("aria-hidden", "true");

        });

});

/* =====================================================
   PART 2 - DISTRICT / TALUKA / VILLAGE DETAILS
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* MODEL DETAILS */

    const modelDetails = {

        district: {
            label: "DISTRICT FRANCHISE",
            title: "District Partner",
            description:
                "Build a strong agricultural business presence across your district. Connect with farmers, retailers and agricultural communities while developing a wider business network.",

            image:
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",

            highlights: [
                "Opportunity to develop a district-level network",
                "Connect with farmers and agricultural retailers",
                "Explore agriculture-related business categories",
                "Build long-term business relationships"
            ]
        },

        taluka: {
            label: "TALUKA FRANCHISE",
            title: "Taluka Partner",
            description:
                "Create a strong local business network across your taluka. Work closely with farmers, local retailers and agricultural communities to expand access to agricultural products and services.",

            image:
                "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1100&q=85",

            highlights: [
                "Develop a taluka-level business network",
                "Build relationships with nearby farmers",
                "Explore local agricultural opportunities",
                "Grow through community connections"
            ]
        },

        village: {
            label: "VILLAGE FRANCHISE",
            title: "Village Partner",
            description:
                "Become a local agricultural business partner and connect directly with your village farming community. Help make agricultural products and services more accessible to local farmers.",

            image:
                "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1100&q=85",

            highlights: [
                "Build a village-level business presence",
                "Connect directly with local farmers",
                "Support access to agricultural products",
                "Develop a trusted local business identity"
            ]
        }

    };

    /* POPUP ELEMENTS */

    const modelsModal = document.getElementById(
        "franchiseModelsModal"
    );

    const detailsModal = document.getElementById(
        "modelDetailsModal"
    );

    const detailsImage = document.getElementById(
        "fpDetailsImage"
    );

    const detailsLabel = document.getElementById(
        "fpDetailsLabel"
    );

    const detailsTitle = document.getElementById(
        "fpDetailsTitle"
    );

    const detailsDescription = document.getElementById(
        "fpDetailsDescription"
    );

    const detailsHighlights = document.getElementById(
        "fpDetailsHighlights"
    );

    const applyButton = document.getElementById(
        "fpDetailsApply"
    );

    /* OPEN SELECTED MODEL DETAILS */

    document.querySelectorAll(".fp-explore-model")
        .forEach(function (button) {

            button.addEventListener("click", function () {

                const modelName = button.getAttribute(
                    "data-model"
                );

                const model = modelDetails[modelName];

                if (!model || !detailsModal) {
                    return;
                }

                /* UPDATE IMAGE */

                if (detailsImage) {
                    detailsImage.src = model.image;
                    detailsImage.alt = model.title;
                }

                /* UPDATE TEXT */

                if (detailsLabel) {
                    detailsLabel.textContent = model.label;
                }

                if (detailsTitle) {
                    detailsTitle.textContent = model.title;
                }

                if (detailsDescription) {
                    detailsDescription.textContent =
                        model.description;
                }

                /* UPDATE HIGHLIGHTS */

                if (detailsHighlights) {

                    detailsHighlights.replaceChildren();

                    model.highlights.forEach(function (item) {

                        const listItem =
                            document.createElement("li");

                        listItem.textContent = item;

                        detailsHighlights.appendChild(listItem);

                    });

                }

                /* CLOSE MODELS POPUP */

                if (modelsModal) {

                    modelsModal.classList.remove("show");

                    modelsModal.setAttribute(
                        "aria-hidden",
                        "true"
                    );

                }

                /* OPEN DETAILS POPUP */

                detailsModal.classList.add("show");

                detailsModal.setAttribute(
                    "aria-hidden",
                    "false"
                );

                document.body.classList.add(
                    "fp-modal-open"
                );

            });

        });

    /* CONTACT BUTTON */

    if (applyButton) {

        applyButton.addEventListener("click", function () {

            window.location.href = "contact.html";

        });

    }

});

/* =====================================================
   PART 3 - MOBILE MENU + HEADER + FOOTER YEAR
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* ================================================
       MOBILE NAVIGATION ELEMENTS
    ================================================ */

    const menuToggle = document.getElementById(
        "fpMenuToggle"
    );

    const navigation = document.getElementById(
        "fpNavigation"
    );

    /* ================================================
       OPEN / CLOSE MOBILE MENU
    ================================================ */

    function closeMobileMenu() {

        if (!menuToggle || !navigation) return;

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

    function toggleMobileMenu() {

        if (!menuToggle || !navigation) return;

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    }

    if (menuToggle && navigation) {

        menuToggle.addEventListener(
            "click",
            toggleMobileMenu
        );

        /* CLOSE MENU AFTER CLICKING A LINK */

        navigation.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                closeMobileMenu();

            });

        });

        /* CLOSE MENU WITH ESCAPE */

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                closeMobileMenu();
            }

        });

        /* CLOSE MENU WHEN CLICKING OUTSIDE */

        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navigation.contains(event.target);

            const clickedToggle =
                menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMobileMenu();
            }

        });

    }

    /* ================================================
       HEADER SCROLL EFFECT
    ================================================ */

    const header = document.getElementById("fpHeader");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 30) {

            header.classList.add("scrolled");

        } else {

            header.classList.remove("scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        updateHeader,
        { passive: true }
    );

    updateHeader();

    /* ================================================
       AUTOMATIC FOOTER YEAR
    ================================================ */

    const currentYear = document.getElementById(
        "fpCurrentYear"
    );

    if (currentYear) {

        currentYear.textContent =
            new Date().getFullYear();

    }

    /* ================================================
       CLOSE MOBILE MENU ON RESIZE
    ================================================ */

    window.addEventListener("resize", function () {

        if (window.innerWidth > 900) {
            closeMobileMenu();
        }

    });

});

/* =========================================
   PARTNER FORM — POPUP & WHATSAPP
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const partnerModal = document.getElementById("partnerFormModal");
    const partnerForm = document.getElementById("fpPartnerForm");

    if (!partnerModal || !partnerForm) return;

    // Open partner form from header CTA
    const partnerButtons = document.querySelectorAll(
        "#fpHeader .fp-header-cta"
    );

    function openPartnerForm(event) {
        event.preventDefault();

        // Close other franchise popups
        document.querySelectorAll(".fp-modal-overlay.show").forEach(function (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        });

        partnerModal.classList.add("show");
        partnerModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("fp-modal-open");

        setTimeout(function () {
            const nameField = document.getElementById("fpPartnerName");
            if (nameField) nameField.focus();
        }, 150);
    }

    partnerButtons.forEach(function (button) {
        button.addEventListener("click", openPartnerForm);
    });

    // Close form popup
    function closePartnerForm() {
        partnerModal.classList.remove("show");
        partnerModal.setAttribute("aria-hidden", "true");

        const anotherModalOpen = document.querySelector(
            ".fp-modal-overlay.show"
        );

        if (!anotherModalOpen) {
            document.body.classList.remove("fp-modal-open");
        }
    }

    partnerModal.querySelectorAll("[data-close-modal]").forEach(function (button) {
        button.addEventListener("click", closePartnerForm);
    });

    partnerModal.addEventListener("click", function (event) {
        if (event.target === partnerModal) {
            closePartnerForm();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && partnerModal.classList.contains("show")) {
            closePartnerForm();
        }
    });

    // Submit form to WhatsApp
    partnerForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!partnerForm.reportValidity()) return;

        const name = document.getElementById("fpPartnerName").value.trim();
        const phone = document.getElementById("fpPartnerPhone").value.trim();
        const email = document.getElementById("fpPartnerEmail").value.trim();
        const model = document.getElementById("fpPartnerModel").value;
        const state = document.getElementById("fpPartnerState").value.trim();
        const district = document.getElementById("fpPartnerDistrict").value.trim();
        const area = document.getElementById("fpPartnerArea").value.trim();
        const message = document.getElementById("fpPartnerMessage").value.trim();

        const whatsappMessage =
            "🌱 *NEW FRANCHISE ENQUIRY — BHOSALE AGRO MART*\n\n" +
            "*Full Name:* " + name + "\n" +
            "*Mobile Number:* " + phone + "\n" +
            "*Email:* " + (email || "Not provided") + "\n" +
            "*Franchise Model:* " + model + "\n" +
            "*State:* " + state + "\n" +
            "*District:* " + district + "\n" +
            "*Taluka / Village:* " + (area || "Not provided") + "\n" +
            "*Message:* " + (message || "Not provided") + "\n\n" +
            "I am interested in becoming a Bhosale Agro Mart franchise partner.";

        const whatsappNumber = "917720912812";

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

});

/* =========================================
   FIX — BECOME A PARTNER OPENS FORM ONLY
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const partnerButtons = document.querySelectorAll(
        "#fpHeader .fp-header-cta"
    );

    const partnerModal = document.getElementById("partnerFormModal");

    if (!partnerModal || !partnerButtons.length) return;

    function showPartnerForm(event) {
        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        // Close all other popups
        document.querySelectorAll(".fp-modal-overlay").forEach(function (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        });

        // Open only partner form
        partnerModal.classList.add("show");
        partnerModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("fp-modal-open");

        setTimeout(function () {
            const nameInput = document.getElementById("fpPartnerName");
            if (nameInput) nameInput.focus();
        }, 200);
    }

    partnerButtons.forEach(function (button) {
        // Capture phase blocks the old popup action
        button.addEventListener("click", showPartnerForm, true);
    });

});
