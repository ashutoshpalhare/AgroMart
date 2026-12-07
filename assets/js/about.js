
/* =========================================
   BHOSALE AGRO MART - ABOUT PAGE
   JAVASCRIPT PART 1
   Menu, Navigation and Main Popups
========================================= */

(function () {
    "use strict";

    /* =====================================
       ELEMENTS
    ===================================== */

    const menuToggle = document.getElementById("menuToggle");
    const menuClose = document.getElementById("menuClose");
    const navDrawer = document.getElementById("mainNavigation");
    const navOverlay = document.getElementById("menuOverlay");

    /* =====================================
       SCROLL LOCK
    ===================================== */

    function updateScrollLock() {
        const menuOpen = navDrawer &&
            navDrawer.classList.contains("active");

        const popupOpen = document.querySelector(
            ".popup-overlay.active"
        );

        const detailOpen = document.querySelector(
            ".extra-detail-overlay.active"
        );

        document.body.classList.toggle(
            "no-scroll",
            Boolean(menuOpen || popupOpen || detailOpen)
        );
    }

    /* =====================================
       OPEN MENU
    ===================================== */

    function openMenu() {
        if (!navDrawer || !navOverlay) return;

        navDrawer.classList.add("active");
        navOverlay.classList.add("active");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "true");
        }

        updateScrollLock();
    }

    /* =====================================
       CLOSE MENU
    ===================================== */

    function closeMenu() {
        if (!navDrawer || !navOverlay) return;

        navDrawer.classList.remove("active");
        navOverlay.classList.remove("active");

        if (menuToggle) {
            menuToggle.setAttribute("aria-expanded", "false");
        }

        updateScrollLock();
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            if (navDrawer.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });
    }

    if (menuClose) {
        menuClose.addEventListener("click", closeMenu);
    }

    if (navOverlay) {
        navOverlay.addEventListener("click", closeMenu);
    }

    /* =====================================
       NAVIGATION SUBMENUS
    ===================================== */

    const navGroups = document.querySelectorAll(".nav-group");

    navGroups.forEach(function (group) {
        const toggle = group.querySelector(".nav-group-toggle");

        if (!toggle) return;

        toggle.addEventListener("click", function () {
            const isOpen = group.classList.contains("active");

            navGroups.forEach(function (otherGroup) {
                otherGroup.classList.remove("active");

                const otherToggle = otherGroup.querySelector(
                    ".nav-group-toggle"
                );

                if (otherToggle) {
                    otherToggle.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            });

            if (!isOpen) {
                group.classList.add("active");
                toggle.setAttribute("aria-expanded", "true");
            }

            updateScrollLock();
        });
    });

    /* =====================================
       CLOSE MENU AFTER NAVIGATION
    ===================================== */

    const navigationLinks = document.querySelectorAll(
        ".main-navigation a"
    );

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            closeMenu();
        });
    });

    /* =====================================
       MAIN POPUP SYSTEM
    ===================================== */

    function openPopup(popupId) {
        const popup = document.getElementById(popupId);

        if (!popup) {
            console.warn("Popup not found:", popupId);
            return;
        }

        closeMenu();

        document.querySelectorAll(".popup-overlay.active").forEach(
            function (activePopup) {
                activePopup.classList.remove("active");
            }
        );

        popup.classList.add("active");
        popup.setAttribute("aria-hidden", "false");

        const popupContent = popup.querySelector(".popup-content");

        if (popupContent) {
            popupContent.scrollTop = 0;
        }

        updateScrollLock();

        const closeButton = popup.querySelector("[data-popup-close]");

        if (closeButton) {
            closeButton.focus();
        }
    }

    function closePopup(popup) {
        if (!popup) return;

        popup.classList.remove("active");
        popup.setAttribute("aria-hidden", "true");

        updateScrollLock();
    }

    /* =====================================
       POPUP OPEN BUTTONS
    ===================================== */

    document.querySelectorAll("[data-popup-open]").forEach(
        function (button) {
            button.addEventListener("click", function (event) {
                event.preventDefault();

                const popupId = button.getAttribute(
                    "data-popup-open"
                );

                openPopup(popupId);
            });
        }
    );

    /* =====================================
       POPUP CLOSE BUTTONS
    ===================================== */

    document.querySelectorAll("[data-popup-close]").forEach(
        function (button) {
            button.addEventListener("click", function () {
                const popup = button.closest(".popup-overlay");
                closePopup(popup);
            });
        }
    );

    /* =====================================
       CLOSE POPUP ON BACKGROUND CLICK
    ===================================== */

    document.querySelectorAll(".popup-overlay").forEach(
        function (popup) {
            popup.addEventListener("click", function (event) {
                if (event.target === popup) {
                    closePopup(popup);
                }
            });
        }
    );

    /* =====================================
       PUBLIC ABOUT PAGE FUNCTIONS
    ===================================== */

    window.AboutPage = {
        details: {},

        updateScrollLock: updateScrollLock,

        openPopup: openPopup,

        closePopup: closePopup,

        openMenu: openMenu,

        closeMenu: closeMenu,

        initDetails: function () {}
    };

})();

/* =========================================
   BHOSALE AGRO MART - ABOUT PAGE
   JAVASCRIPT PART 2
   Detailed Popups and Page Functions
========================================= */

(function () {
    "use strict";

    const About = window.AboutPage;

    if (!About) {
        console.error("About.js Part 1 is missing.");
        return;
    }

    /* =====================================
       DETAILED POPUP CONTENT
    ===================================== */

    const detailContent = {

        companyStoryPopup: {
            label: "OUR STORY",
            title: "The Bhosale Agro Mart Journey",
            paragraphs: [
                "Bhosale Agro Mart has been operating in the agriculture business since 2020.",
                "Over time, the business has developed practical experience and a deeper understanding of agricultural needs.",
                "Our focus is on building trust, maintaining quality and supporting the needs of the farming community."
            ],
            points: [
                "Operating in agriculture business since 2020",
                "Practical industry experience",
                "Focus on customer needs",
                "Commitment to continuous improvement"
            ]
        },

        missionPopup: {
            label: "OUR MISSION",
            title: "Our Mission in Agriculture",
            paragraphs: [
                "Our mission is to contribute positively to the agriculture sector through responsible business practices and customer-focused service.",
                "We aim to understand agricultural requirements and work towards providing useful solutions.",
                "We believe that trust, consistency and long-term relationships are important for sustainable business growth."
            ],
            points: [
                "Understand farming requirements",
                "Focus on reliable service",
                "Build lasting relationships",
                "Support responsible agricultural growth"
            ]
        },

        visionPopup: {
            label: "OUR VISION",
            title: "Our Vision for the Future",
            paragraphs: [
                "Our vision is to continue growing as a responsible name in the agriculture business.",
                "We want to strengthen our understanding of the industry and keep improving the way we serve customers.",
                "We believe progress comes through learning, trust and consistent effort."
            ],
            points: [
                "Continuous improvement",
                "Responsible business growth",
                "Strong customer relationships",
                "A future-focused approach"
            ]
        },

        trustPopup: {
            label: "OUR VALUES",
            title: "Building Trust Through Every Interaction",
            paragraphs: [
                "Trust is an important part of every business relationship.",
                "We value clear communication, responsible commitments and respectful customer interactions.",
                "Our goal is to build relationships through consistency and genuine effort."
            ],
            points: [
                "Honest communication",
                "Responsible commitments",
                "Customer-focused approach",
                "Long-term relationships"
            ]
        },

        qualityPopup: {
            label: "OUR VALUES",
            title: "Our Commitment to Quality",
            paragraphs: [
                "Quality is an important consideration in the agriculture business.",
                "We aim to maintain a careful and responsible approach while understanding products and customer requirements.",
                "We believe consistent attention to quality helps build confidence."
            ],
            points: [
                "Attention to product requirements",
                "Responsible service",
                "Consistent work practices",
                "Customer satisfaction"
            ]
        },

        innovationPopup: {
            label: "OUR VALUES",
            title: "Learning and Improving",
            paragraphs: [
                "Agriculture continues to evolve with changing needs and new ideas.",
                "We believe in learning about developments in the industry and improving our understanding.",
                "A willingness to learn helps businesses respond better to changing requirements."
            ],
            points: [
                "Learning about industry developments",
                "Improving business practices",
                "Understanding changing needs",
                "Welcoming useful ideas"
            ]
        },

        sustainabilityPopup: {
            label: "OUR VALUES",
            title: "A Responsible Approach",
            paragraphs: [
                "Responsible business practices are important for the long-term future of agriculture.",
                "We believe in understanding the importance of resources, responsible decisions and sustainable progress.",
                "Our approach is guided by awareness, learning and continuous improvement."
            ],
            points: [
                "Responsible decision-making",
                "Awareness of agricultural needs",
                "Long-term thinking",
                "Continuous learning"
            ]
        },

        productsPopup: {
            label: "WHAT WE DO",
            title: "Agricultural Products",
            paragraphs: [
                "Agricultural products play an important role in supporting farming activities.",
                "We aim to understand customer requirements and provide information about relevant product options.",
                "For product availability and details, customers can contact Bhosale Agro Mart directly."
            ],
            points: [
                "Understanding product requirements",
                "Customer-focused assistance",
                "Product-related information",
                "Direct business communication"
            ]
        },

        businessPopup: {
            label: "BUSINESS OPPORTUNITIES",
            title: "Growing Through Business Relationships",
            paragraphs: [
                "Strong business relationships can create opportunities for learning and growth.",
                "We are interested in understanding suitable business opportunities connected with the agriculture sector.",
                "Every enquiry can be discussed based on its requirements and mutual understanding."
            ],
            points: [
                "Business enquiries",
                "Potential collaborations",
                "Agriculture-related opportunities",
                "Professional communication"
            ]
        },

        whyChoosePopup: {
            label: "WHY BHOSALE AGRO MART",
            title: "A Customer-Focused Approach",
            paragraphs: [
                "Choosing a business partner involves trust, communication and understanding.",
                "Bhosale Agro Mart focuses on practical industry understanding and responsible customer interaction.",
                "We aim to keep improving our service and build relationships through consistent effort."
            ],
            points: [
                "Agriculture business experience since 2020",
                "Customer-focused communication",
                "Practical industry understanding",
                "Commitment to improvement"
            ]
        },

        journeyPopup: {
            label: "OUR JOURNEY",
            title: "Moving Forward Together",
            paragraphs: [
                "Our business journey has been shaped by experience, learning and an understanding of agricultural needs.",
                "Since 2020, we have continued building our presence in the agriculture business.",
                "We look forward to learning more, improving our work and developing meaningful business relationships."
            ],
            points: [
                "Experience gained over time",
                "Continuous learning",
                "Focus on future improvement",
                "Building meaningful relationships"
            ]
        }
    };

    /* =====================================
       CREATE DETAILED POPUP
    ===================================== */

    function createDetailPopup(popupId, data) {

        const detailId = "detail-" + popupId;

        if (document.getElementById(detailId)) {
            return;
        }

        const overlay = document.createElement("div");

        overlay.className = "extra-detail-overlay";
        overlay.id = detailId;
        overlay.setAttribute("aria-hidden", "true");

        const content = document.createElement("div");

        content.className = "extra-detail-content";
        content.setAttribute("role", "dialog");
        content.setAttribute("aria-modal", "true");
        content.setAttribute("aria-labelledby", detailId + "-title");

        const closeButton = document.createElement("button");

        closeButton.type = "button";
        closeButton.className = "extra-detail-close";
        closeButton.textContent = "×";
        closeButton.setAttribute("aria-label", "Close details");

        const label = document.createElement("span");

        label.className = "extra-detail-label";
        label.textContent = data.label;

        const heading = document.createElement("h2");

        heading.id = detailId + "-title";
        heading.textContent = data.title;

        const paragraphContainer = document.createElement("div");

        paragraphContainer.className = "extra-detail-paragraphs";

        data.paragraphs.forEach(function (paragraphText) {
            const paragraph = document.createElement("p");
            paragraph.textContent = paragraphText;
            paragraphContainer.appendChild(paragraph);
        });

        const listHeading = document.createElement("h3");

        listHeading.textContent = "Our Key Focus";

        const list = document.createElement("ul");

        data.points.forEach(function (pointText) {
            const item = document.createElement("li");
            item.textContent = pointText;
            list.appendChild(item);
        });

        const bottomButton = document.createElement("button");

        bottomButton.type = "button";
        bottomButton.className = "extra-detail-bottom-btn";
        bottomButton.textContent = "Back to Main Details";

        content.appendChild(closeButton);
        content.appendChild(label);
        content.appendChild(heading);
        content.appendChild(paragraphContainer);
        content.appendChild(listHeading);
        content.appendChild(list);
        content.appendChild(bottomButton);

        overlay.appendChild(content);
        document.body.appendChild(overlay);

        function closeDetails() {
            overlay.classList.remove("active");
            overlay.setAttribute("aria-hidden", "true");
            About.updateScrollLock();
        }

        closeButton.addEventListener("click", closeDetails);

        bottomButton.addEventListener("click", closeDetails);

        overlay.addEventListener("click", function (event) {
            if (event.target === overlay) {
                closeDetails();
            }
        });

        return {
            open: function () {
                overlay.classList.add("active");
                overlay.setAttribute("aria-hidden", "false");
                About.updateScrollLock();
                closeButton.focus();
            },

            close: closeDetails
        };
    }

    /* =====================================
       ADD EXPLORE MORE BUTTONS
    ===================================== */

    Object.keys(detailContent).forEach(function (popupId) {

        const mainPopup = document.getElementById(popupId);

        if (!mainPopup) {
            console.warn("Main popup not found:", popupId);
            return;
        }

        const popupContent = mainPopup.querySelector(
            ".popup-content"
        );

        if (!popupContent) return;

        const detailPopup = createDetailPopup(
            popupId,
            detailContent[popupId]
        );

        if (!detailPopup) return;

        const existingButton = popupContent.querySelector(
            ".explore-more-btn"
        );

        if (existingButton) return;

        const exploreButton = document.createElement("button");

        exploreButton.type = "button";
        exploreButton.className = "explore-more-btn";
        exploreButton.textContent = "Explore More";

        exploreButton.addEventListener("click", function () {
            detailPopup.open();
        });

        popupContent.appendChild(exploreButton);
    });

    /* =====================================
       ESCAPE KEY SUPPORT
    ===================================== */

    document.addEventListener("keydown", function (event) {

        if (event.key !== "Escape") return;

        const activeDetail = document.querySelector(
            ".extra-detail-overlay.active"
        );

        if (activeDetail) {
            activeDetail.classList.remove("active");
            activeDetail.setAttribute("aria-hidden", "true");
            About.updateScrollLock();
            return;
        }

        const activePopup = document.querySelector(
            ".popup-overlay.active"
        );

        if (activePopup) {
            About.closePopup(activePopup);
            return;
        }

        if (
            navDrawer &&
            navDrawer.classList.contains("active")
        ) {
            About.closeMenu();
        }
    });

    /* =====================================
       BACK TO TOP BUTTON
    ===================================== */

    const backToTop = document.getElementById("backToTop");

    function updateBackToTop() {
        if (!backToTop) return;

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 350
        );
    }

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        window.addEventListener("scroll", updateBackToTop);
        updateBackToTop();
    }

    /* =====================================
       FOOTER YEAR
    ===================================== */

    const currentYear = document.getElementById("currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

    /* =====================================
       SMOOTH INTERNAL NAVIGATION
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(
        function (link) {

            link.addEventListener("click", function (event) {

                const targetId = link.getAttribute("href");

                if (!targetId || targetId === "#") return;

                const target = document.querySelector(targetId);

                if (!target) return;

                event.preventDefault();

                About.closeMenu();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        }
    );

    console.log("Bhosale Agro Mart About Page loaded successfully.");

})();

/* =====================================
   EXPLORE PRODUCT BUTTON
   Open Products Details Page
===================================== */

(function () {
    "use strict";

    const productsPopup = document.getElementById("productsPopup");

    if (!productsPopup) return;

    const buttons = productsPopup.querySelectorAll("a, button");

    buttons.forEach(function (button) {

        const buttonText = button.textContent
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ");

        if (
            buttonText === "explore product" ||
            buttonText === "explore products"
        ) {

            if (button.tagName === "A") {
                button.href = "products-details.html";
            } else {
                button.addEventListener("click", function () {
                    window.location.href = "products-details.html";
                });
            }

        }
    });

})();
