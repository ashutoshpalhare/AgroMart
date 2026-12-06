
/* =========================================================
   BHOSALE AGRO MART — SERVICES PAGE
   SERVICES.JS — PART 1
   SERVICE DATA + EXPLORE BUTTON + BASIC SETUP
========================================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* =====================================================
       1. SERVICE DATA
    ===================================================== */

    const servicesData = {

        "agriculture-consultancy": {
            number: "01",
            category: "EXPERT GUIDANCE",
            title: "Agriculture Consultancy",
            image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
            description: "Get practical agricultural guidance to understand farming options, plan your activities and explore suitable approaches for your farm.",
            features: [
                "Farm planning and guidance",
                "Crop-related information",
                "Agricultural practice awareness",
                "Farming options and opportunities"
            ],
            note: "Connect with our team to discuss your agricultural requirements and learn more about this service."
        },

        "irrigation-solutions": {
            number: "02",
            category: "WATER MANAGEMENT",
            title: "Irrigation Solutions",
            image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1200&q=85",
            description: "Explore irrigation methods and water-management solutions designed to support efficient farm operations.",
            features: [
                "Drip irrigation information",
                "Sprinkler irrigation guidance",
                "Water management practices",
                "Irrigation planning support"
            ],
            note: "Discuss your farm's water requirements with our team to explore suitable irrigation options."
        },

        "protected-cultivation": {
            number: "03",
            category: "MODERN FARMING",
            title: "Protected Cultivation",
            image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=85",
            description: "Discover protected cultivation methods and modern growing environments for planned agricultural production.",
            features: [
                "Polyhouse farming information",
                "Shade net cultivation guidance",
                "Protected farming awareness",
                "Growing environment planning"
            ],
            note: "Contact our team to understand protected cultivation options for your agricultural project."
        },

        "organic-natural-farming": {
            number: "04",
            category: "SUSTAINABLE AGRICULTURE",
            title: "Organic & Natural Farming",
            image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
            description: "Learn about organic and natural farming approaches, soil care and responsible agricultural practices.",
            features: [
                "Organic farming awareness",
                "Natural farming practices",
                "Soil health information",
                "Organic input guidance"
            ],
            note: "Talk to our team to learn more about organic and natural farming practices."
        },

        "animal-husbandry": {
            number: "05",
            category: "ALLIED AGRICULTURE",
            title: "Animal Husbandry & Allied Services",
            image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=1200&q=85",
            description: "Explore information about livestock management and allied agricultural activities that can support farm-based livelihoods.",
            features: [
                "Livestock management awareness",
                "Dairy farming information",
                "Animal husbandry guidance",
                "Allied farming opportunities"
            ],
            note: "Connect with our team to discuss your livestock and allied agricultural requirements."
        },

        "farm-development": {
            number: "06",
            category: "FARM DEVELOPMENT",
            title: "Farm Development & Contract Farming",
            image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=85",
            description: "Understand agricultural project planning, land utilisation and contract farming opportunities.",
            features: [
                "Agricultural project planning",
                "Land utilisation information",
                "Contract farming awareness",
                "Farm development guidance"
            ],
            note: "Discuss your farm development plans and explore relevant opportunities with our team."
        },

        "government-schemes": {
            number: "07",
            category: "FARMER SUPPORT",
            title: "Government Schemes & Subsidy Assistance",
            image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=85",
            description: "Understand agricultural schemes, subsidy information and basic application guidance.",
            features: [
                "Agricultural scheme information",
                "Subsidy awareness",
                "Basic application guidance",
                "Farmer support information"
            ],
            note: "Scheme eligibility and benefits depend on official government guidelines. Contact our team for basic guidance."
        },

        "agricultural-business": {
            number: "08",
            category: "AGRICULTURAL MARKETING",
            title: "Agricultural Business & Marketing Services",
            image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=85",
            description: "Explore agricultural business planning, produce marketing and market opportunities.",
            features: [
                "Agricultural business planning",
                "Produce marketing information",
                "Market opportunity awareness",
                "Agribusiness guidance"
            ],
            note: "Connect with our team to discuss your agricultural business and marketing requirements."
        }

    };


    /* =====================================================
       2. HTML ELEMENT REFERENCES
    ===================================================== */

    const exploreButton = document.getElementById("exploreServicesBtn");
    const servicesSection = document.getElementById("allServicesSection");
    const servicesGrid = document.getElementById("servicesCardsGrid");

    const serviceModal = document.getElementById("serviceModal");
    const modalDialog = serviceModal
        ? serviceModal.querySelector(".service-modal-dialog")
        : null;

    const modalBackdrop = document.getElementById("serviceModalBackdrop");
    const closeModalButton = document.getElementById("closeServiceModal");
    const backButton = document.getElementById("serviceModalBackButton");

    const modalImage = document.getElementById("serviceModalImage");
    const modalNumber = document.getElementById("serviceModalNumber");
    const modalCategory = document.getElementById("serviceModalCategory");
    const modalTitle = document.getElementById("serviceModalTitle");
    const modalDescription = document.getElementById("serviceModalDescription");
    const modalFeatures = document.getElementById("serviceModalFeatures");
    const modalNote = document.getElementById("serviceModalNote");
    const modalEnquiry = document.getElementById("serviceModalEnquiry");


    /* =====================================================
       3. EXPLORE OUR SERVICES BUTTON
       Independent of the service modal.
    ===================================================== */

    if (exploreButton && servicesSection) {

        exploreButton.addEventListener("click", function () {

            servicesSection.hidden = false;
            servicesSection.removeAttribute("hidden");

            servicesSection.setAttribute("aria-hidden", "false");

            exploreButton.setAttribute("aria-expanded", "true");

        });

    } else {

        console.error(
            "Services page: Explore button or services section was not found.",
            {
                exploreButtonFound: Boolean(exploreButton),
                servicesSectionFound: Boolean(servicesSection)
            }
        );

    }


    /* =====================================================
       4. BASIC MODAL ELEMENT CHECK
       Modal errors will NOT stop the Explore button.
    ===================================================== */

    const modalElementsAvailable = Boolean(
        serviceModal &&
        modalDialog &&
        closeModalButton &&
        modalImage &&
        modalNumber &&
        modalCategory &&
        modalTitle &&
        modalDescription &&
        modalFeatures &&
        modalNote &&
        modalEnquiry
    );

    if (!modalElementsAvailable) {
        console.warn(
            "Services page: Some modal elements are missing. Explore button remains independent."
        );
    }


    /* =====================================================
       PART 1 ENDS HERE
       PART 2 WILL CONTINUE IN THIS SAME FILE.
    ===================================================== */

/* =========================================================
   BHOSALE AGRO MART — SERVICES PAGE
   SERVICES.JS — PART 2
   SERVICE MODAL + DYNAMIC DETAILS
========================================================= */


/* =====================================================
   5. MODAL OPEN FUNCTION
===================================================== */

function openServiceModal(serviceKey) {

    if (!modalElementsAvailable) {
        console.error("Service modal cannot open: Required modal elements are missing.");
        return;
    }

    const service = servicesData[serviceKey];

    if (!service) {
        console.error("Service data not found:", serviceKey);
        return;
    }

    /* UPDATE MODAL CONTENT */

    modalNumber.textContent = "SERVICE " + service.number;

    modalCategory.textContent = service.category;

    modalTitle.textContent = service.title;

    modalDescription.textContent = service.description;

    modalNote.textContent = service.note;

    /* UPDATE MODAL IMAGE */

    modalImage.src = service.image;
    modalImage.alt = service.title;

    /* UPDATE SERVICE FEATURES */

    modalFeatures.innerHTML = "";

    service.features.forEach(function (feature) {

        const featureItem = document.createElement("div");

        featureItem.className = "service-modal-feature";

        const checkIcon = document.createElement("span");

        checkIcon.className = "feature-check";
        checkIcon.textContent = "✓";

        const featureText = document.createElement("span");

        featureText.textContent = feature;

        featureItem.appendChild(checkIcon);
        featureItem.appendChild(featureText);

        modalFeatures.appendChild(featureItem);

    });

    /* UPDATE WHATSAPP ENQUIRY */

    const whatsappMessage =
        "Hello Bhosale Agro Mart,%0A%0A" +
        "I would like to enquire about:%0A" +
        service.title +
        "%0A%0APlease share more information.";

    modalEnquiry.href =
        "https://wa.me/917720912812?text=" + whatsappMessage;

    /* SHOW MODAL */

    serviceModal.hidden = false;

    serviceModal.removeAttribute("hidden");

    serviceModal.setAttribute("aria-hidden", "false");

    document.body.classList.add("service-modal-open");

    /* PREVENT BACKGROUND SCROLL */

    document.body.style.overflow = "hidden";

    /* FOCUS MODAL */

    modalDialog.focus();

}


/* =====================================================
   6. MODAL CLOSE FUNCTION
===================================================== */

function closeServiceModal() {

    if (!serviceModal) {
        return;
    }

    serviceModal.hidden = true;

    serviceModal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("service-modal-open");

    document.body.style.overflow = "";

    /* RETURN FOCUS TO PREVIOUSLY SELECTED CARD */

    if (lastOpenedCard && document.contains(lastOpenedCard)) {
        lastOpenedCard.focus();
    }

}


/* =====================================================
   7. SERVICE CARD CLICK HANDLER
===================================================== */

let lastOpenedCard = null;

if (servicesGrid) {

    servicesGrid.addEventListener("click", function (event) {

        const card = event.target.closest(".service-card");

        if (!card || !servicesGrid.contains(card)) {
            return;
        }

        const serviceKey = card.getAttribute("data-service");

        if (!serviceKey) {
            console.error("Service card is missing data-service attribute.");
            return;
        }

        if (!servicesData[serviceKey]) {
            console.error("No matching service data:", serviceKey);
            return;
        }

        lastOpenedCard = card;

        openServiceModal(serviceKey);

    });

}


/* =====================================================
   8. MODAL CLOSE BUTTON
===================================================== */

if (closeModalButton) {

    closeModalButton.addEventListener("click", function () {
        closeServiceModal();
    });

}


/* =====================================================
   9. MODAL BACK BUTTON
===================================================== */

if (backButton) {

    backButton.addEventListener("click", function () {
        closeServiceModal();
    });

}


/* =====================================================
   10. MODAL BACKDROP CLICK
===================================================== */

if (modalBackdrop) {

    modalBackdrop.addEventListener("click", function () {
        closeServiceModal();
    });

}


/* =====================================================
   11. ESCAPE KEY TO CLOSE MODAL
===================================================== */

document.addEventListener("keydown", function (event) {

    if (
        event.key === "Escape" &&
        serviceModal &&
        !serviceModal.hidden
    ) {
        closeServiceModal();
    }

});


/* =====================================================
   PART 2 ENDS HERE
   DO NOT ADD ANOTHER DOMContentLoaded WRAPPER.
===================================================== */

/* =========================================================
   BHOSALE AGRO MART — SERVICES PAGE
   SERVICES.JS — PART 3
   PRELOADER + FOOTER + BACK TO TOP
========================================================= */


/* =====================================================
   12. PRELOADER
===================================================== */

const preloader = document.getElementById("preloader");

function hidePreloader() {

    if (!preloader) {
        return;
    }

    preloader.classList.add("preloader-hidden");

    window.setTimeout(function () {

        preloader.style.display = "none";

    }, 500);

}

/* Hide preloader after page load */

if (document.readyState === "complete") {

    hidePreloader();

} else {

    window.addEventListener("load", hidePreloader, {
        once: true
    });

}

/* Safety fallback if page load event is delayed */

window.setTimeout(hidePreloader, 4000);


/* =====================================================
   13. CURRENT YEAR
===================================================== */

const currentYearElement = document.getElementById("currentYear");

if (currentYearElement) {

    currentYearElement.textContent = new Date().getFullYear();

}


/* =====================================================
   14. BACK TO TOP BUTTON
===================================================== */

const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {

    function updateBackToTopButton() {

        if (window.scrollY > 350) {

            backToTopButton.classList.add("show");

        } else {

            backToTopButton.classList.remove("show");

        }

    }

    window.addEventListener("scroll", updateBackToTopButton, {
        passive: true
    });

    updateBackToTopButton();

    backToTopButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =====================================================
   15. WHATSAPP FLOATING BUTTON COMPATIBILITY
===================================================== */

/*
   Your HTML uses .floating-whatsapp
   Your CSS uses .whatsapp-float

   Add both classes so the existing CSS can apply.
*/

const floatingWhatsapp = document.querySelector(".floating-whatsapp");

if (floatingWhatsapp) {

    floatingWhatsapp.classList.add("whatsapp-float");

}


/* =====================================================
   16. INITIAL PAGE STATE
===================================================== */

document.documentElement.classList.add("services-js-loaded");


/* =====================================================
   SERVICES.JS — END
===================================================== */

}); // END DOMContentLoaded

/* =====================================================
   SERVICES LIST POPUP — FINAL ADDITION
===================================================== */

(function () {
    "use strict";

    const exploreBtn = document.getElementById("exploreServicesBtn");
    const servicesPopup = document.getElementById("allServicesSection");

    if (!exploreBtn || !servicesPopup) {
        console.error("Services popup: Required elements not found.");
        return;
    }

    const popupContainer = servicesPopup.querySelector(".container");

    if (!popupContainer) {
        console.error("Services popup: Container not found.");
        return;
    }

    /* CREATE CLOSE BUTTON */

    let closeBtn = document.getElementById("servicesPopupClose");

    if (!closeBtn) {
        closeBtn = document.createElement("button");

        closeBtn.type = "button";
        closeBtn.id = "servicesPopupClose";
        closeBtn.className = "services-popup-close";
        closeBtn.setAttribute("aria-label", "Close services popup");
        closeBtn.innerHTML = "&times;";

        popupContainer.insertBefore(
            closeBtn,
            popupContainer.firstChild
        );
    }

    /* OPEN POPUP */

    function openServicesPopup() {
        servicesPopup.hidden = false;
        servicesPopup.removeAttribute("hidden");

        servicesPopup.classList.add("services-popup-open");

        servicesPopup.setAttribute("aria-hidden", "false");

        document.body.classList.add("services-popup-active");

        exploreBtn.setAttribute("aria-expanded", "true");

        closeBtn.focus();
    }

    /* CLOSE POPUP */

    function closeServicesPopup() {
        servicesPopup.classList.remove("services-popup-open");

        servicesPopup.hidden = true;

        servicesPopup.setAttribute("aria-hidden", "true");

        document.body.classList.remove("services-popup-active");

        exploreBtn.setAttribute("aria-expanded", "false");

        exploreBtn.focus();
    }

    /* EXPLORE BUTTON */

    exploreBtn.addEventListener("click", function (event) {
        event.preventDefault();
        openServicesPopup();
    });

    /* CLOSE BUTTON */

    closeBtn.addEventListener("click", closeServicesPopup);

    /* ESCAPE KEY */

    document.addEventListener("keydown", function (event) {
        if (
            event.key === "Escape" &&
            servicesPopup.classList.contains("services-popup-open")
        ) {
            closeServicesPopup();
        }
    });

})();
