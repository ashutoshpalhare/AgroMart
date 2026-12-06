
/* =========================================
   BHOSALE AGRO MART
   AGRO CONSULTANCY JAVASCRIPT
   Complete File Replacement
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    /* =====================================
       1. CONSULTANCY DATA - ALL 8 SERVICES
    ===================================== */

    const consultancyData = {
        agriculture: {
            title: "Agriculture Consultancy",
            category: "Crop & Farm Guidance",
            image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85",
            description:
                "Get practical guidance to improve your farming methods, crop selection and overall farm productivity. Our agriculture consultancy helps farmers make informed decisions for better crop management.",
            highlights: [
                "Crop selection and seasonal planning",
                "Farm management guidance",
                "Soil health and crop nutrition advice",
                "Practical productivity improvement tips"
            ]
        },

        irrigation: {
            title: "Irrigation Consultancy",
            category: "Water Management",
            image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1000&q=85",
            description:
                "Plan an efficient irrigation system for your farm with guidance on water management, irrigation methods and crop water requirements. Make better use of available water resources.",
            highlights: [
                "Drip and sprinkler irrigation guidance",
                "Water requirement planning",
                "Irrigation scheduling support",
                "Water-saving farm practices"
            ]
        },

        protected: {
            title: "Protected Farming",
            category: "Modern Farming",
            image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=85",
            description:
                "Explore modern protected farming methods such as greenhouse and polyhouse cultivation. Get guidance on planning a suitable protected cultivation setup for your crops and farm conditions.",
            highlights: [
                "Polyhouse and greenhouse guidance",
                "Protected crop selection",
                "Structure planning support",
                "Modern cultivation practices"
            ]
        },

        organic: {
            title: "Organic Farming",
            category: "Natural Cultivation",
            image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&w=1000&q=85",
            description:
                "Learn about natural and organic farming practices that focus on soil health, responsible crop nutrition and sustainable cultivation. Get guidance on adopting organic methods on your farm.",
            highlights: [
                "Organic crop management guidance",
                "Compost and organic manure practices",
                "Natural soil health improvement",
                "Sustainable farming methods"
            ]
        },

        animal: {
            title: "Animal Husbandry",
            category: "Livestock Farming",
            image: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=1000&q=85",
            description:
                "Get general guidance for livestock and allied farming activities. Understand farm planning, animal care practices and how animal husbandry can support your agricultural activities.",
            highlights: [
                "Livestock farm planning",
                "Basic animal care guidance",
                "Feed and farm management practices",
                "Allied agriculture activity guidance"
            ]
        },

        development: {
            title: "Farm Development",
            category: "Farm Infrastructure",
            image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1000&q=85",
            description:
                "Plan the development of your farm with practical guidance on farm layout, infrastructure and cultivation facilities. Build a farm plan according to your land and agricultural goals.",
            highlights: [
                "Farm layout and planning",
                "Agriculture infrastructure guidance",
                "Farm improvement suggestions",
                "Cultivation facility planning"
            ]
        },

        schemes: {
            title: "Government Schemes",
            category: "Agriculture Support",
            image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1000&q=85",
            description:
                "Understand agriculture-related government schemes and available support options. Get general guidance on scheme information, eligibility requirements and the documents commonly needed for applications.",
            highlights: [
                "Agriculture scheme information",
                "General eligibility guidance",
                "Application document checklist",
                "Guidance on subsidy-related processes"
            ]
        },

        business: {
            title: "Agriculture Business",
            category: "Agri Business Planning",
            image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1000&q=85",
            description:
                "Explore agriculture business opportunities and learn how to plan your agri-business activities. Get general guidance on business planning, farm produce marketing and value-added opportunities.",
            highlights: [
                "Agri-business planning guidance",
                "Farm produce marketing ideas",
                "Agriculture business opportunities",
                "Value-added farming guidance"
            ]
        }
    };


    /* =====================================
       2. SELECT HTML ELEMENTS
    ===================================== */

    const listModal = document.getElementById("consultancyListModal");
    const detailsModal = document.getElementById("consultancyDetailsModal");

    const detailsImage = document.getElementById("acDetailsImage");
    const detailsCategory = document.getElementById("acDetailsCategory");
    const detailsTitle = document.getElementById("acDetailsTitle");
    const detailsDescription = document.getElementById("acDetailsDescription");
    const detailsHighlights = document.getElementById("acDetailsHighlights");

    const enquireButton = document.getElementById("acEnquireNow");

    const menuToggle = document.getElementById("acMenuToggle");
    const navigation = document.querySelector(".ac-nav");

    const currentYear = document.getElementById("acCurrentYear");


    /* =====================================
       3. MODAL OPEN / CLOSE FUNCTIONS
    ===================================== */

    function getModalOverlay(modal) {
        if (!modal) return null;

        if (modal.classList.contains("ac-modal-overlay")) {
            return modal;
        }

        return modal.closest(".ac-modal-overlay") || modal;
    }

    function openModal(modal) {
        const overlay = getModalOverlay(modal);

        if (!overlay) return;

        overlay.style.display = "flex";
        overlay.classList.add("active", "open", "is-open");

        overlay.setAttribute("aria-hidden", "false");
        document.body.classList.add("ac-modal-open");

        // Prevent background page scrolling while popup is open
        document.body.style.overflow = "hidden";
    }

    function closeModal(modal) {
        const overlay = getModalOverlay(modal);

        if (!overlay) return;

        overlay.classList.remove("active", "open", "is-open");
        overlay.style.display = "none";
        overlay.setAttribute("aria-hidden", "true");

        // Restore page scrolling only when all popups are closed
        const remainingOpenModal = document.querySelector(
            ".ac-modal-overlay.active, " +
            ".ac-modal-overlay.open, " +
            ".ac-modal-overlay.is-open"
        );

        if (!remainingOpenModal) {
            document.body.classList.remove("ac-modal-open");
            document.body.style.overflow = "";
        }
    }

    function closeAllModals() {
        document.querySelectorAll(".ac-modal-overlay").forEach(function (modal) {
            modal.classList.remove("active", "open", "is-open");
            modal.style.display = "none";
            modal.setAttribute("aria-hidden", "true");
        });

        document.body.classList.remove("ac-modal-open");
        document.body.style.overflow = "";
    }


    /* =====================================
       4. EXPLORE CONSULTANCY
       Opens all 8 consultancy options
       Does NOT open any details automatically
    ===================================== */

    function openConsultancyList() {
        // Close details first if it was already open
        closeModal(detailsModal);

        // Open the list containing all 8 options
        openModal(listModal);
    }

    document.querySelectorAll('[data-open-modal="consultancyListModal"]').forEach(
        function (button) {
            button.addEventListener("click", function (event) {
                event.preventDefault();
                openConsultancyList();
            });
        }
    );


    /* =====================================
       5. OPEN INDIVIDUAL CONSULTANCY DETAILS
    ===================================== */

    function showConsultancyDetails(serviceKey) {
        const service = consultancyData[serviceKey];

        // Stop if an invalid service key is clicked
        if (!service) {
            console.warn("Consultancy service not found:", serviceKey);
            return;
        }

        // Update details image
        if (detailsImage) {
            detailsImage.src = service.image;
            detailsImage.alt = service.title;

            detailsImage.onerror = function () {
                this.onerror = null;
                this.src =
                    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85";
            };
        }

        // Update category
        if (detailsCategory) {
            detailsCategory.textContent = service.category;
        }

        // Update title
        if (detailsTitle) {
            detailsTitle.textContent = service.title;
        }

        // Update description
        if (detailsDescription) {
            detailsDescription.textContent = service.description;
        }

        // Update highlights
        if (detailsHighlights) {
            detailsHighlights.innerHTML = "";

            service.highlights.forEach(function (highlight) {
                const item = document.createElement("div");
                item.className = "ac-detail-highlight";
                item.textContent = highlight;

                detailsHighlights.appendChild(item);
            });
        }

        // Update Enquire Now link with selected consultancy
        if (enquireButton) {
            const phoneNumber = "917720912812";
            const message =
                "Hello Bhosale Agro Mart, I would like to enquire about " +
                service.title +
                ". Please share more details.";

            enquireButton.href =
                "https://wa.me/" +
                phoneNumber +
                "?text=" +
                encodeURIComponent(message);

            enquireButton.target = "_blank";
            enquireButton.rel = "noopener noreferrer";
        }

        // Close the list popup and open ONLY selected service details
        closeModal(listModal);
        openModal(detailsModal);
    }


    /* =====================================
       6. CONSULTANCY OPTION CLICK
       Clicking a list option opens its details
    ===================================== */

    if (listModal) {
        listModal.addEventListener("click", function (event) {
            const option = event.target.closest("[data-service]");

            if (!option || !listModal.contains(option)) return;

            event.preventDefault();

            const serviceKey = option.getAttribute("data-service");

            showConsultancyDetails(serviceKey);
        });
    }


    /* =====================================
       7. SERVICE CARD / LEARN MORE CLICK
       Direct service cards also open details
    ===================================== */

    document.querySelectorAll(".ac-service-card").forEach(function (card) {
        card.addEventListener("click", function (event) {
            // Ignore clicks on Explore Consultancy buttons
            if (event.target.closest('[data-open-modal="consultancyListModal"]')) {
                return;
            }

            const serviceKey = card.getAttribute("data-service");

            if (serviceKey && consultancyData[serviceKey]) {
                showConsultancyDetails(serviceKey);
            }
        });
    });

    // Buttons/links with data-service outside the list popup
    document.querySelectorAll("[data-service]").forEach(function (button) {
        button.addEventListener("click", function (event) {
            if (listModal && listModal.contains(button)) {
                return;
            }

            // Service card clicks are handled by the card listener
            if (button.closest(".ac-service-card")) {
                return;
            }

            const serviceKey = button.getAttribute("data-service");

            if (serviceKey && consultancyData[serviceKey]) {
                event.preventDefault();
                showConsultancyDetails(serviceKey);
            }
        });
    });


    /* =====================================
       8. CLOSE BUTTONS
       Any element with data-close-modal
    ===================================== */

    document.querySelectorAll("[data-close-modal]").forEach(function (button) {
        button.addEventListener("click", function (event) {
            event.preventDefault();

            const modal = button.closest(".ac-modal-overlay");

            if (modal) {
                closeModal(modal);
            } else {
                closeAllModals();
            }
        });
    });


    /* =====================================
       9. CLICK OUTSIDE POPUP TO CLOSE
    ===================================== */

    document.querySelectorAll(".ac-modal-overlay").forEach(function (overlay) {
        overlay.addEventListener("click", function (event) {
            // Close only when the overlay itself is clicked
            if (event.target === overlay) {
                closeModal(overlay);
            }
        });
    });


    /* =====================================
       10. ESCAPE KEY TO CLOSE POPUPS
    ===================================== */

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeAllModals();
        }
    });


    /* =====================================
       11. MOBILE NAVIGATION MENU
    ===================================== */

    if (menuToggle && navigation) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {
            const isOpen =
                navigation.classList.contains("active") ||
                navigation.classList.contains("open") ||
                navigation.classList.contains("is-open");

            if (isOpen) {
                navigation.classList.remove("active", "open", "is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            } else {
                navigation.classList.add("active");
                menuToggle.setAttribute("aria-expanded", "true");
            }
        });

        // Close mobile menu after clicking a navigation link
        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("active", "open", "is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });

        // Close mobile navigation when resizing to desktop
        window.addEventListener("resize", function () {
            if (window.innerWidth > 760) {
                navigation.classList.remove("active", "open", "is-open");
                menuToggle.setAttribute("aria-expanded", "false");
            }
        });
    }


    /* =====================================
       12. FOOTER CURRENT YEAR
    ===================================== */

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }


    /* =====================================
       13. INITIAL MODAL STATE
       Keep all popups closed on page load
    ===================================== */

    document.querySelectorAll(".ac-modal-overlay").forEach(function (modal) {
        modal.classList.remove("active", "open", "is-open");
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
    });

    document.body.classList.remove("ac-modal-open");
    document.body.style.overflow = "";

    console.log("Bhosale Agro Mart Consultancy JS loaded successfully.");
});
