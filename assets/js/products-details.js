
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
                        const isActive = button === chip;
                        button.classList.toggle("active", isActive);
                        button.setAttribute("aria-pressed", String(isActive));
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
        const relatedProducts = popup ? popup.querySelector("#relatedProducts") : null;
        const relatedProductLinks = popup ? popup.querySelector("#relatedProductLinks") : null;

        const backToTop = document.querySelector(
            ".back-to-top"
        );

        const catalog = document.querySelector(
            "#catalogGrid"
        );
        let lastFocusedElement = null;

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


            if (relatedProducts && relatedProductLinks && catalog) {
                const relatedMap = {
                    irrigation:["pipes","pumps","greenhouse"], pipes:["irrigation","pumps","equipment"],
                    pumps:["irrigation","pipes","equipment"], greenhouse:["irrigation","seeds","accessories"],
                    equipment:["irrigation","pipes","accessories"], seeds:["fertilizers","organic","crop-protection"],
                    fertilizers:["seeds","organic","crop-protection"], "crop-protection":["seeds","fertilizers","organic"],
                    organic:["seeds","fertilizers","crop-protection"], accessories:["equipment","greenhouse","irrigation"],
                    "animal-products":["organic","seeds","equipment"]
                };
                relatedProductLinks.replaceChildren();
                (relatedMap[card.dataset.category] || []).forEach((category) => {
                    const relatedCard = catalog.querySelector('.catalog-card[data-category="' + category + '"]');
                    const relatedName = relatedCard?.querySelector(".catalog-content h3")?.textContent.trim();
                    if (!relatedCard || !relatedName) return;
                    const button = document.createElement("button");
                    button.type = "button";
                    button.textContent = relatedName;
                    button.addEventListener("click", () => {
                        closeProductPopup();
                        relatedCard.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",block:"center"});
                        window.setTimeout(() => openProductPopup(relatedCard), 180);
                    });
                    relatedProductLinks.appendChild(button);
                });
                relatedProducts.hidden = relatedProductLinks.children.length === 0;
            }

            if (popupEnquiry) {
                const message = "Namaste Bhosale Agro Mart, I am interested in " +
                    productName + ". Please share current price, specifications and availability.";
                popupEnquiry.href = "https://wa.me/917720912812?text=" + encodeURIComponent(message);
                popupEnquiry.target = "_blank";
                popupEnquiry.rel = "noopener noreferrer";
                popupEnquiry.removeAttribute("aria-disabled");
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


            /* Move focus into the dialog after it becomes visible. */

            if (popupClose) {
                popupClose.focus();
            } else if (popupBox) {
                popupBox.focus();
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

                if (!popup || !popup.classList.contains("active")) {
                    return;
                }

                if (event.key === "Escape") {
                    closeProductPopup();
                    return;
                }

                if (event.key === "Tab" && popupBox) {
                    const focusable = Array.from(popupBox.querySelectorAll(
                        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
                    )).filter((element) => element.getClientRects().length > 0);

                    if (!focusable.length) {
                        event.preventDefault();
                        popupBox.focus();
                        return;
                    }

                    const first = focusable[0];
                    const last = focusable[focusable.length - 1];

                    if (event.shiftKey && (document.activeElement === first || !popupBox.contains(document.activeElement))) {
                        event.preventDefault();
                        last.focus();
                    } else if (!event.shiftKey && (document.activeElement === last || !popupBox.contains(document.activeElement))) {
                        event.preventDefault();
                        first.focus();
                    }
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
            "Product popup initialized."
        );

    });

})();