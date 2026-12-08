
/* =====================================================
   BHOSALE AGRO MART - FRANCHISE PAGE
   PART 1 - MODEL DATA + POPUP SYSTEM
===================================================== */

let franchisePartnerReturnFocus = null;
let franchiseModalReturnFocus = null;

document.addEventListener("DOMContentLoaded", function () {

    "use strict";

    /* ================================================
       ELEMENTS
    ================================================ */

    const body = document.body;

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
        if (!document.querySelector(".fp-modal-overlay.show")) {
            franchiseModalReturnFocus = document.activeElement;
        }

        closeAllModals(false);

        modal.classList.add("show");

        body.classList.add("fp-modal-open");

        modal.setAttribute("aria-hidden", "false");

        const closeButton = modal.querySelector(
            "[data-close-modal]"
        );

        if (closeButton) closeButton.focus();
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
            if (franchiseModalReturnFocus && typeof franchiseModalReturnFocus.focus === "function") {
                franchiseModalReturnFocus.focus({ preventScroll: true });
            }
            franchiseModalReturnFocus = null;
        }
    }

    /* ================================================
       CLOSE ALL MODALS
    ================================================ */

    function closeAllModals(restoreFocus = true) {
        const hadOpenModal = Boolean(document.querySelector(".fp-modal-overlay.show"));

        document.querySelectorAll(".fp-modal-overlay.show")
            .forEach(function (modal) {

                modal.classList.remove("show");

                modal.setAttribute("aria-hidden", "true");

            });

        body.classList.remove("fp-modal-open");
        if (restoreFocus && hadOpenModal && franchiseModalReturnFocus && typeof franchiseModalReturnFocus.focus === "function") {
            franchiseModalReturnFocus.focus({ preventScroll: true });
            franchiseModalReturnFocus = null;
        }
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

        if (modal && modal.id !== "partnerFormModal") {
            closeModal(modal);
        }

    });

    /* ================================================
       CLOSE WHEN BACKDROP IS CLICKED
    ================================================ */

    document.querySelectorAll(".fp-modal-overlay")
        .forEach(function (modal) {

            modal.addEventListener("click", function (event) {

                // The partner form owns its close/focus-restoration lifecycle below.
                // Avoid running both generic and partner-specific backdrop handlers.
                if (event.target === modal && modal.id !== "partnerFormModal") {
                    closeModal(modal);
                }

            });

        });

    /* ================================================
       ESCAPE KEY CLOSE
    ================================================ */

    document.addEventListener("keydown", function (event) {
        const activeModal = document.querySelector(".fp-modal-overlay.show");
        if (!activeModal || activeModal.id === "partnerFormModal") return;

        if (event.key === "Escape") {
            closeAllModals();
            return;
        }
        if (event.key !== "Tab") return;

        const focusable = [...activeModal.querySelectorAll(
            'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
        )].filter(element => element.getClientRects().length > 0);
        if (!focusable.length) {
            event.preventDefault();
            activeModal.querySelector('[role="dialog"]')?.focus();
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === activeModal)) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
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

    let activeModel = "";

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

                activeModel = modelName;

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

                const closeButton = detailsModal.querySelector("[data-close-modal]");
                if (closeButton) closeButton.focus();

            });

        });

    /* CONTACT BUTTON */

    if (applyButton) {

        applyButton.addEventListener("click", function () {
            const partnerModal = document.getElementById("partnerFormModal");
            const modelSelect = document.getElementById("fpPartnerModel");
            const nameField = document.getElementById("fpPartnerName");

            if (!partnerModal) {
                window.location.href = "contact.html";
                return;
            }

            franchisePartnerReturnFocus = franchiseModalReturnFocus || document.querySelector(".site-header .header-contact-btn");
            detailsModal.classList.remove("show");
            detailsModal.setAttribute("aria-hidden", "true");
            partnerModal.classList.add("show");
            partnerModal.setAttribute("aria-hidden", "false");
            document.body.classList.add("fp-modal-open");

            if (modelSelect) {
                modelSelect.value = {
                    district: "District Franchise",
                    taluka: "Taluka Franchise",
                    village: "Village Franchise"
                }[activeModel] || "Not Decided Yet";
            }

            if (nameField) nameField.focus();
        });

    }

});

/* PARTNER FORM — POPUP & WHATSAPP */

document.addEventListener("DOMContentLoaded", function () {

    const partnerModal = document.getElementById("partnerFormModal");
    const partnerForm = document.getElementById("fpPartnerForm");

    if (!partnerModal || !partnerForm) return;

    // Open partner form from header CTA
    const partnerButtons = document.querySelectorAll(
        ".site-header .header-contact-btn"
    );

    function openPartnerForm(event) {
        event.preventDefault();
        franchisePartnerReturnFocus = event.currentTarget;

        // Close other franchise popups
        document.querySelectorAll(".fp-modal-overlay.show").forEach(function (modal) {
            modal.classList.remove("show");
            modal.setAttribute("aria-hidden", "true");
        });

        partnerModal.classList.add("show");
        partnerModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("fp-modal-open");

        const nameField = document.getElementById("fpPartnerName");
        if (nameField) nameField.focus();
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
        if (franchisePartnerReturnFocus && typeof franchisePartnerReturnFocus.focus === "function") {
            franchisePartnerReturnFocus.focus({ preventScroll: true });
        }
        franchisePartnerReturnFocus = null;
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
        if (!partnerModal.classList.contains("show")) return;
        if (event.key === "Escape") {
            closePartnerForm();
            return;
        }
        if (event.key !== "Tab") return;

        const focusable = [...partnerModal.querySelectorAll(
            'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled])'
        )].filter(element => element.getClientRects().length > 0);
        if (!focusable.length) return;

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

    partnerForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!partnerForm.reportValidity()) return;
        if (window.BAMWhatsApp) {
            window.BAMWhatsApp.openForm(partnerForm, "Franchise partnership enquiry");
        } else {
            alert("WhatsApp enquiry helper could not be loaded. No information has been sent.");
        }
    });

});

