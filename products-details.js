
/* =========================================
   BHOSALE AGRO MART
   PRODUCTS DETAILS - JAVASCRIPT
   PART 1: SEARCH + FILTER + SORT
========================================= */

(() => {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {

        const catalog = document.querySelector("#catalogGrid");
        const searchInput = document.querySelector("#productSearch");
        const clearSearch = document.querySelector("#clearProductSearch");
        const filterContainer = document.querySelector("#productFilters");
        const resultCount = document.querySelector("#productResultCount");
        const emptyState = document.querySelector("#productEmptyState");

        if (!catalog) {
            console.warn("Product catalog not found: #catalogGrid");
            return;
        }

        const originalCards = Array.from(
            catalog.querySelectorAll(".catalog-card")
        );

        if (!originalCards.length) {
            console.warn("No .catalog-card products found.");
            return;
        }

        let activeCategory = "all";
        let searchText = "";

        const normalize = (text) => {
            return String(text || "")
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .replace(/[^a-z0-9\s]/g, " ")
                .replace(/\s+/g, " ")
                .trim();
        };

        const getCardInfo = (card, index) => {
            const title = card.querySelector(
                ".catalog-content h3"
            );

            const description = card.querySelector(
                ".catalog-content p"
            );

            const categoryElement = card.querySelector(
                ".catalog-category, .catalog-tag"
            );

            const image = card.querySelector(
                ".catalog-image img"
            );

            const category = normalize(
                card.dataset.category ||
                (categoryElement
                    ? categoryElement.textContent
                    : "")
            );

            const searchableText = normalize([
                title ? title.textContent : "",
                description ? description.textContent : "",
                category,
                card.dataset.search || "",
                card.dataset.keywords || "",
                card.textContent || "",
                image ? image.alt : ""
            ].join(" "));

            card.dataset.originalOrder = index;

            return {
                card,
                index,
                category,
                searchableText
            };
        };

        const products = originalCards.map(getCardInfo);

        const matchesCategory = (product) => {
            if (activeCategory === "all") {
                return true;
            }

            return product.category.includes(
                normalize(activeCategory)
            );
        };

        const matchesSearch = (product) => {
            if (!searchText) {
                return true;
            }

            return product.searchableText.includes(searchText);
        };

        const updateResultCount = (count) => {
            if (resultCount) {
                resultCount.textContent =
                    `${count} Product${count === 1 ? "" : "s"} Found`;
            }
        };

        const updateEmptyState = (count) => {
            if (emptyState) {
                emptyState.hidden = count > 0;
            }
        };

        const updateClearButton = () => {
            if (clearSearch) {
                clearSearch.hidden = !searchText;
            }
        };

        const applyFilters = () => {

            const matchingProducts = [];
            const otherProducts = [];

            products.forEach((product) => {

                const isMatch =
                    matchesCategory(product) &&
                    matchesSearch(product);

                product.card.hidden = !isMatch;

                if (isMatch) {
                    matchingProducts.push(product);
                } else {
                    otherProducts.push(product);
                }

            });

            /*
             * Matching products move to the top.
             * Their original order is preserved.
             */

            matchingProducts
                .sort((a, b) => a.index - b.index)
                .forEach((product) => {
                    catalog.appendChild(product.card);
                });

            /*
             * Non-matching cards remain below
             * matching products and stay hidden.
             */

            otherProducts
                .sort((a, b) => a.index - b.index)
                .forEach((product) => {
                    catalog.appendChild(product.card);
                });

            updateResultCount(matchingProducts.length);
            updateEmptyState(matchingProducts.length);
            updateClearButton();

        };

        /* ---------- LIVE SEARCH ---------- */

        if (searchInput) {

            searchInput.addEventListener("input", () => {

                searchText = normalize(searchInput.value);

                applyFilters();

            });

        }

        /* ---------- CLEAR SEARCH ---------- */

        if (clearSearch) {

            clearSearch.addEventListener("click", () => {

                if (searchInput) {
                    searchInput.value = "";
                    searchInput.focus();
                }

                searchText = "";

                applyFilters();

            });

        }

        /* ---------- CATEGORY FILTERS ---------- */

        if (filterContainer) {

            filterContainer.addEventListener("click", (event) => {

                const chip = event.target.closest(
                    ".filter-chip[data-filter]"
                );

                if (!chip) return;

                activeCategory = normalize(
                    chip.dataset.filter || "all"
                );

                filterContainer
                    .querySelectorAll(".filter-chip")
                    .forEach((button) => {
                        button.classList.toggle(
                            "active",
                            button === chip
                        );
                    });

                applyFilters();

            });

        }

        /* ---------- INITIALIZE ---------- */

        applyFilters();

        console.info(
            "Products search initialized:",
            products.length,
            "products"
        );

    });

})();
/* =========================================
   BHOSALE AGRO MART
   PRODUCTS DETAILS - JAVASCRIPT
   PART 2: PRODUCT POPUP + WHATSAPP ENQUIRY
========================================= */

(() => {
    "use strict";

    document.addEventListener("DOMContentLoaded", () => {

        /* ---------- ELEMENTS ---------- */

        const popup = document.querySelector(
            "#productDetailPopup"
        );

        const popupBox = popup
            ? popup.querySelector(".product-popup-box")
            : null;

        const popupOverlay = popup
            ? popup.querySelector(".product-popup-overlay")
            : null;

        const popupClose = popup
            ? popup.querySelector(".product-popup-close")
            : null;

        const popupImage = popup
            ? popup.querySelector(".product-popup-image img")
            : null;

        const popupCategory = popup
            ? popup.querySelector(".product-popup-category")
            : null;

        const popupName = popup
            ? popup.querySelector("#popupProductName")
            : null;

        const popupDescription = popup
            ? popup.querySelector("#popupProductDescription")
            : null;

        const popupEnquiry = popup
            ? popup.querySelector(".product-popup-enquiry")
            : null;

        const backToTop = document.querySelector(
            ".back-to-top"
        );

        const catalog = document.querySelector(
            "#catalogGrid"
        );

        /*
         * Bhosale Agro Mart WhatsApp number.
         * Country code included, without + sign.
         */

        const WHATSAPP_NUMBER = "917720912812";

        let lastFocusedElement = null;


        /* ---------- WHATSAPP LINK ---------- */

        const createWhatsAppLink = (productName) => {

            const message =
                `Hello Bhosale Agro Mart,%0A%0A` +
                `I am interested in ${productName}. ` +
                `Please share the price and details.%0A%0A` +
                `Thank you.`;

            return (
                "https://wa.me/" +
                WHATSAPP_NUMBER +
                "?text=" +
                encodeURIComponent(
                    message.replace(/%0A/g, "\n")
                )
            );

        };


        /* ---------- OPEN PRODUCT POPUP ---------- */

        const openProductPopup = (card) => {

            if (!popup || !card) {
                return;
            }

            const titleElement = card.querySelector(
                ".catalog-content h3"
            );

            const descriptionElement = card.querySelector(
                ".catalog-content p"
            );

            const categoryElement = card.querySelector(
                ".catalog-category, .catalog-tag"
            );

            const imageElement = card.querySelector(
                ".catalog-image img"
            );

            const productName = titleElement
                ? titleElement.textContent.trim()
                : "Agricultural Product";

            const productDescription = descriptionElement
                ? descriptionElement.textContent.trim()
                : "Contact us for product information and availability.";

            const productCategory = categoryElement
                ? categoryElement.textContent.trim()
                : "Agricultural Product";


            /* Set product name */

            if (popupName) {
                popupName.textContent = productName;
            }


            /* Set product description */

            if (popupDescription) {
                popupDescription.textContent =
                    productDescription;
            }


            /* Set product category */

            if (popupCategory) {
                popupCategory.textContent =
                    productCategory;
            }


            /* Set product image */

            if (popupImage && imageElement) {

                popupImage.src = imageElement.src;

                popupImage.alt =
                    imageElement.alt || productName;

            }


            /* Set WhatsApp enquiry link */

            if (popupEnquiry) {

                popupEnquiry.href =
                    createWhatsAppLink(productName);

                popupEnquiry.target = "_blank";

                popupEnquiry.rel =
                    "noopener noreferrer";

            }


            /* Open popup */

            lastFocusedElement =
                document.activeElement;

            popup.classList.add("active");

            popup.setAttribute(
                "aria-hidden",
                "false"
            );

            document.body.style.overflow = "hidden";


            /* Focus close button */

            if (popupClose) {
                popupClose.focus();
            }

        };


        /* ---------- CLOSE PRODUCT POPUP ---------- */

        const closeProductPopup = () => {

            if (!popup) {
                return;
            }

            popup.classList.remove("active");

            popup.setAttribute(
                "aria-hidden",
                "true"
            );

            document.body.style.overflow = "";


            /* Return focus to previous element */

            if (
                lastFocusedElement &&
                typeof lastFocusedElement.focus === "function"
            ) {
                lastFocusedElement.focus();
            }

        };


        /* ---------- PRODUCT DETAIL BUTTON ---------- */

        if (catalog) {

            catalog.addEventListener(
                "click",
                (event) => {

                    const detailButton = event.target.closest(
                        ".catalog-detail-link"
                    );

                    if (!detailButton) {
                        return;
                    }

                    event.preventDefault();

                    const productCard =
                        detailButton.closest(".catalog-card");

                    if (!productCard) {
                        return;
                    }

                    openProductPopup(productCard);

                }
            );

        }


        /* ---------- CLOSE BUTTON ---------- */

        if (popupClose) {

            popupClose.addEventListener(
                "click",
                closeProductPopup
            );

        }


        /* ---------- CLICK OUTSIDE POPUP ---------- */

        if (popupOverlay) {

            popupOverlay.addEventListener(
                "click",
                closeProductPopup
            );

        }


        /* ---------- ESCAPE KEY ---------- */

        document.addEventListener(
            "keydown",
            (event) => {

                if (
                    event.key === "Escape" &&
                    popup &&
                    popup.classList.contains("active")
                ) {
                    closeProductPopup();
                }

            }
        );


        /* ---------- BACK TO TOP ---------- */

        if (backToTop) {

            backToTop.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    window.scrollTo({
                        top: 0,
                        behavior: "smooth"
                    });

                }
            );

        }


        /* ---------- INITIAL POPUP STATE ---------- */

        if (popup) {

            popup.classList.remove("active");

            popup.setAttribute(
                "aria-hidden",
                "true"
            );

        }


        console.info(
            "Product popup and WhatsApp enquiry initialized."
        );

    });

})();