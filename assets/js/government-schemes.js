
/* =====================================================
   BHOSALE AGRO MART
   GOVERNMENT SCHEMES - COMPLETE JAVASCRIPT
   PART 1: MASTER SCHEME DATABASE
===================================================== */

(function () {
    "use strict";

    window.BAMSchemes = window.BAMSchemes || {};

    const app = window.BAMSchemes;

    app.favouriteStorageKey = "bam_government_scheme_favourites";
    app.checklistStorageKey = "bam_government_scheme_checklist";

    /*
      IMPORTANT:
      Scheme IDs are matched with HTML data-scheme.
      Additional schemes are added to Explore All popup.
    */

    app.schemeDatabase = [

        {
            id: "pm-kisan",
            name: "PM-KISAN Samman Nidhi",
            category: "income",
            categoryName: "Income Support",
            label: "INCOME SUPPORT",
            icon: "fa-indian-rupee-sign",
            type: "Central Scheme",
            description: "Financial assistance for eligible farmer families through Direct Benefit Transfer.",
            overview: "PM-KISAN provides eligible landholding farmer families financial assistance of ₹6,000 per year in three instalments, subject to scheme rules.",
            benefits: [
                "₹6,000 annual assistance for eligible farmer families.",
                "Payment through Direct Benefit Transfer.",
                "Three instalments during the year."
            ],
            eligibility: [
                "Eligible landholding farmer families.",
                "Land records and family details must satisfy scheme guidelines.",
                "Specified excluded categories are not eligible."
            ],
            documents: [
                "Aadhaar card",
                "Bank account details",
                "Land records",
                "Registered mobile number"
            ],
            process: [
                "Visit the official PM-KISAN portal.",
                "Open the Farmer Corner section.",
                "Complete registration where applicable.",
                "Submit the required details and complete verification."
            ],
            notice: "Eligibility and payment are subject to official guidelines and verification.",

        },

        {
            id: "pmfby",
            name: "Pradhan Mantri Fasal Bima Yojana",
            category: "insurance",
            categoryName: "Insurance",
            label: "CROP INSURANCE",
            icon: "fa-shield-halved",
            type: "Central Scheme",
            description: "Crop insurance support against specified crop losses and notified risks.",
            overview: "PMFBY provides crop insurance protection to eligible farmers growing notified crops in notified areas.",
            benefits: [
                "Insurance protection against notified crop risks.",
                "Coverage for specified natural calamities, pests and diseases.",
                "Claims subject to policy conditions and assessment."
            ],
            eligibility: [
                "Farmers growing notified crops in notified areas.",
                "Eligible landholding, tenant and sharecropper farmers as per applicable rules.",
                "Application within the notified season deadline."
            ],
            documents: [
                "Aadhaar card",
                "Bank account details",
                "Land or cultivation records",
                "Crop and sowing details"
            ],
            process: [
                "Check notified crops and areas.",
                "Apply through an authorised channel.",
                "Submit required farmer and crop details.",
                "Keep the application acknowledgement."
            ],
            notice: "Coverage, premium and deadlines vary by crop, area and season.",

        },

        {
            id: "kcc",
            name: "Kisan Credit Card",
            category: "credit",
            categoryName: "Credit",
            label: "AGRICULTURAL CREDIT",
            icon: "fa-credit-card",
            type: "Credit Facility",
            description: "Institutional credit facility for eligible farmers' agricultural needs.",
            overview: "Kisan Credit Card helps eligible farmers access timely credit for cultivation and certain related activities.",
            benefits: [
                "Access to eligible crop credit.",
                "Support for agricultural input expenses.",
                "Credit for certain allied activities under applicable rules."
            ],
            eligibility: [
                "Eligible individual or joint cultivators.",
                "Tenant farmers and sharecroppers under applicable bank rules.",
                "Eligible farmer groups."
            ],
            documents: [
                "Identity proof",
                "Address proof",
                "Land or cultivation records",
                "Bank-prescribed application documents"
            ],
            process: [
                "Contact a participating bank.",
                "Complete the KCC application.",
                "Submit the required documents.",
                "Complete bank verification and assessment."
            ],
            notice: "Credit limits and loan terms are determined by applicable rules and the lending bank.",

        },

        {
            id: "pmksy",
            name: "Pradhan Mantri Krishi Sinchayee Yojana",
            category: "development",
            categoryName: "Development",
            label: "IRRIGATION",
            icon: "fa-droplet",
            type: "Central Scheme",
            description: "Promotes irrigation access, water conservation and efficient water use.",
            overview: "PMKSY focuses on improving irrigation infrastructure and water-use efficiency in agriculture.",
            benefits: [
                "Support for eligible irrigation initiatives.",
                "Promotion of efficient water-use practices.",
                "Encouragement of water conservation."
            ],
            eligibility: [
                "Eligibility depends on the scheme component.",
                "Farmers and other permitted beneficiaries may qualify.",
                "State and project guidelines apply."
            ],
            documents: [
                "Identity proof",
                "Land or beneficiary details",
                "Bank details where required",
                "Department-prescribed documents"
            ],
            process: [
                "Identify the applicable scheme component.",
                "Contact the agriculture or irrigation department.",
                "Submit the prescribed application.",
                "Complete verification."
            ],
            notice: "Benefits and application procedures depend on the applicable component.",

        },

        {
            id: "aif",
            name: "Agriculture Infrastructure Fund",
            category: "credit",
            categoryName: "Credit",
            label: "INFRASTRUCTURE",
            icon: "fa-warehouse",
            type: "Financing Support",
            description: "Financing support for eligible post-harvest and community farming infrastructure.",
            overview: "AIF supports eligible investments in post-harvest management infrastructure and community farming assets.",
            benefits: [
                "Financing support for eligible projects.",
                "Interest subvention for eligible loans under applicable conditions.",
                "Support for post-harvest infrastructure."
            ],
            eligibility: [
                "Eligible farmers and farmer groups.",
                "Farmer Producer Organisations.",
                "Cooperatives and other permitted entities."
            ],
            documents: [
                "Identity and organisation documents",
                "Project report",
                "Cost estimates",
                "Bank and financial documents"
            ],
            process: [
                "Check project eligibility.",
                "Prepare a project proposal.",
                "Apply through the official portal or participating lender.",
                "Complete lender appraisal."
            ],
            notice: "Loan approval and benefits are subject to current guidelines and lender assessment.",

        },

        {
            id: "mahadbt",
            name: "MahaDBT Farmer Schemes",
            category: "development",
            categoryName: "Development",
            label: "MAHARASHTRA FARMER SCHEMES",
            icon: "fa-tractor",
            type: "Maharashtra Government",
            description: "Online access to eligible Maharashtra agriculture and farmer benefit schemes.",
            overview: "MahaDBT provides an online platform for eligible applicants to access notified Maharashtra government schemes.",
            benefits: [
                "Online access to farmer-oriented schemes.",
                "Application tracking facilities.",
                "Access to eligible agriculture assistance."
            ],
            eligibility: [
                "Eligibility depends on the selected scheme.",
                "Maharashtra-specific conditions may apply.",
                "Verification and approval are required."
            ],
            documents: [
                "Aadhaar card",
                "Bank account details",
                "Land records where required",
                "Applicable category certificates"
            ],
            process: [
                "Open the official MahaDBT Farmer portal.",
                "Register or log in.",
                "Complete the farmer profile.",
                "Select the relevant scheme and submit documents.",
                "Track application status."
            ],
            notice: "Available schemes and application windows may change.",

        },

        {
            id: "soil-health-card",
            name: "Soil Health Card Scheme",
            category: "development",
            categoryName: "Development",
            label: "SOIL MANAGEMENT",
            icon: "fa-flask",
            type: "Central Scheme",
            description: "Soil testing and nutrient recommendations to support balanced fertiliser use.",
            overview: "The Soil Health Card initiative helps farmers understand soil nutrient status and receive recommendations for soil management.",
            benefits: [
                "Information about soil nutrient status.",
                "Recommendations for nutrient management.",
                "Support for informed fertiliser use."
            ],
            eligibility: [
                "Farmers covered under the programme in participating areas.",
                "Availability depends on local implementation."
            ],
            documents: [
                "Farmer identification details",
                "Land and field information",
                "Other details requested by the local department"
            ],
            process: [
                "Contact the local agriculture department.",
                "Arrange soil sampling as instructed.",
                "Complete the required farmer details.",
                "Collect or access the soil test report."
            ],
            notice: "Testing and card availability depend on local programme implementation.",

        },

        {
            id: "enam",
            name: "National Agriculture Market (e-NAM)",
            category: "development",
            categoryName: "Development",
            label: "AGRICULTURAL MARKET",
            icon: "fa-store",
            type: "Central Initiative",
            description: "Electronic trading platform connecting participating agricultural markets.",
            overview: "e-NAM aims to support transparent agricultural marketing through an electronic trading platform.",
            benefits: [
                "Online access to participating markets.",
                "Market information and price discovery.",
                "Electronic trading facilities where available."
            ],
            eligibility: [
                "Farmers and other permitted market participants.",
                "Participation depends on the registered market and applicable rules."
            ],
            documents: [
                "Identity proof",
                "Bank details where required",
                "Farmer registration details",
                "Market-specific documents"
            ],
            process: [
                "Check participating markets.",
                "Register through the applicable channel.",
                "Complete verification.",
                "Follow the market's trading process."
            ],
            notice: "Facilities depend on the participating market and current platform rules.",

        },

        {
            id: "agriculture-mechanization",
            name: "Agricultural Mechanization Support",
            category: "development",
            categoryName: "Development",
            label: "FARM MECHANIZATION",
            icon: "fa-gears",
            type: "Agriculture Support",
            description: "Government programmes may provide assistance for eligible agricultural machinery and equipment.",
            overview: "Agricultural mechanization programmes support access to eligible machinery and equipment under applicable central or state components.",
            benefits: [
                "Possible assistance for eligible machinery.",
                "Support for improved farm operations.",
                "Access to mechanization facilities under applicable programmes."
            ],
            eligibility: [
                "Eligibility depends on the specific state or central programme.",
                "Equipment and beneficiary conditions apply."
            ],
            documents: [
                "Identity proof",
                "Land or farmer details",
                "Bank account information",
                "Equipment quotation where required"
            ],
            process: [
                "Check current state agriculture department notifications.",
                "Identify eligible equipment.",
                "Apply through the prescribed portal or office.",
                "Complete verification before purchase where required."
            ],
            notice: "This is a programme category; availability and benefits depend on current notifications.",

        },

        {
            id: "pm-kusum",
            name: "PM-KUSUM Scheme",
            category: "development",
            categoryName: "Development",
            label: "SOLAR AGRICULTURE",
            icon: "fa-solar-panel",
            type: "Central Scheme",
            description: "Promotes solar energy solutions for eligible agricultural applications.",
            overview: "PM-KUSUM supports eligible solarisation of agricultural pumps and decentralised renewable energy installations.",
            benefits: [
                "Support for eligible solar agriculture projects.",
                "Potential reduction in conventional energy dependence.",
                "Renewable energy opportunities under scheme conditions."
            ],
            eligibility: [
                "Eligibility depends on the scheme component.",
                "Farmers and other permitted applicants may qualify.",
                "State implementation rules apply."
            ],
            documents: [
                "Identity proof",
                "Land or pump details",
                "Bank account details",
                "Other state-prescribed documents"
            ],
            process: [
                "Check the state implementing agency notification.",
                "Review the applicable component.",
                "Submit the application as instructed.",
                "Complete technical and beneficiary verification."
            ],
            notice: "Applications and subsidies depend on current state implementation and available allocations.",

        },

        {
            id: "nmsa",
            name: "National Mission for Sustainable Agriculture",
            category: "development",
            categoryName: "Development",
            label: "SUSTAINABLE AGRICULTURE",
            icon: "fa-leaf",
            type: "Central Mission",
            description: "Promotes sustainable and climate-resilient agricultural practices.",
            overview: "NMSA supports sustainable agriculture approaches and improved resource management through applicable programme components.",
            benefits: [
                "Promotion of sustainable farming practices.",
                "Support for resource conservation initiatives.",
                "Encouragement of climate-resilient agriculture."
            ],
            eligibility: [
                "Eligibility varies by component and implementing programme.",
                "Local department guidelines apply."
            ],
            documents: [
                "Farmer identification",
                "Land or beneficiary details",
                "Bank details where applicable",
                "Component-specific documents"
            ],
            process: [
                "Check current programme availability.",
                "Contact the local agriculture department.",
                "Submit the prescribed application.",
                "Complete the required verification."
            ],
            notice: "Specific benefits depend on the currently active component and official guidelines.",

        },

        {
            id: "rkv y",
            name: "Rashtriya Krishi Vikas Yojana",
            category: "development",
            categoryName: "Development",
            label: "AGRICULTURE DEVELOPMENT",
            icon: "fa-seedling",
            type: "Central Scheme",
            description: "Supports agriculture and allied-sector development through approved projects.",
            overview: "RKVY supports state-led agriculture and allied-sector development initiatives through approved projects and components.",
            benefits: [
                "Support for approved agriculture development projects.",
                "Encouragement of innovation and infrastructure.",
                "State-specific agriculture initiatives."
            ],
            eligibility: [
                "Eligibility depends on the approved project or component.",
                "Beneficiary conditions are set by the implementing authority."
            ],
            documents: [
                "Identity proof",
                "Project or beneficiary details",
                "Bank details where required",
                "Documents prescribed by the department"
            ],
            process: [
                "Check the state agriculture department's current initiatives.",
                "Identify the relevant approved component.",
                "Submit the required application.",
                "Follow the implementing authority's process."
            ],
            notice: "This programme is implemented through approved components; individual benefits are not automatic.",

        }

    ];

    /* FIND SCHEME BY ID */
app.getSchemeData = function (schemeId) {
        return app.schemeDatabase.find(function (scheme) {
            return scheme.id === schemeId;
        }) || null;
    };

    /* FIND ORIGINAL HTML CARD USING data-scheme */
    app.getOriginalCard = function (schemeId) {
        const grid = document.getElementById("featuredSchemesGrid");
        if (!grid) return null;

        return Array.from(
            grid.querySelectorAll(".scheme-card")
        ).find(function (card) {
            return card.dataset.scheme === schemeId;
        }) || null;
    };

    /* FIND SCHEME ID FROM ANY CARD */
    app.getSchemeId = function (card) {
        if (!card) return "";

        return (
            card.dataset.scheme ||
            card.dataset.schemeId ||
            card.id ||
            ""
        );
    };

    /* FIND ALL ORIGINAL FEATURED CARDS */
    app.getOriginalCards = function () {
        const grid = document.getElementById("featuredSchemesGrid");

        if (!grid) return [];

        return Array.from(
            grid.querySelectorAll(".scheme-card")
        );
    };

    console.log(
        "BAMS Schemes Part 1 loaded:",
        app.schemeDatabase.length,
        "scheme records."
    );

})();
/* =========================================================
   BAMS GOVERNMENT SCHEMES
   PART 2: ALL SCHEMES CARD RENDERING
========================================================= */

(function () {
    "use strict";

    const app = window.BAMSchemes;
    if (!app || !app.schemeDatabase) {
        console.error("BAMS Schemes Part 1 not loaded.");
        return;
    }

    // Correct the RKVY ID from Part 1 automatically.
    if (app.schemeDatabase["rkv y"]) {
        app.schemeDatabase.rkvy = {
            ...app.schemeDatabase["rkv y"],
            id: "rkvy"
        };
        delete app.schemeDatabase["rkv y"];
    }

    app.escapeHTML = function (value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;"
            }[char];
        });
    };

    app.createSchemeCard = function (scheme) {
        if (!scheme) return null;

        const id = app.escapeHTML(scheme.id);
        const name = app.escapeHTML(scheme.name);
        const category = app.escapeHTML(scheme.category);
        const categoryName = app.escapeHTML(scheme.categoryName);
        const label = app.escapeHTML(scheme.label || "Government Scheme");
        const icon = app.escapeHTML(scheme.icon || "fa-seedling");
        const description = app.escapeHTML(
            scheme.description || scheme.overview || ""
        );

        const article = document.createElement("article");
        article.className = "scheme-card";
        article.dataset.scheme = id;
        article.dataset.category = category;

        article.innerHTML = `
            <div class="scheme-card-top">
                <div class="scheme-icon-wrap">
                    <i class="fa-solid ${icon}" aria-hidden="true"></i>
                </div>

                <button
                    type="button"
                    class="scheme-favourite-btn"
                    data-favourite="${id}"
                    aria-label="Add ${name} to favourites"
                    aria-pressed="false"
                    title="Add to favourites">
                    <i class="fa-regular fa-heart" aria-hidden="true"></i>
                </button>
            </div>

            <div class="scheme-card-content">
                <span class="scheme-category-badge">${categoryName}</span>
                <span class="scheme-card-label">${label}</span>

                <h3>${name}</h3>

                <p>${description}</p>
            </div>

            <div class="scheme-card-footer">
                <button
                    type="button"
                    class="scheme-view-details"
                    data-scheme-details="${id}">
                    View Details
                    <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                </button>
            </div>
        `;

        return article;
    };

    app.createSchemeCopy = function (scheme) {
        if (!scheme) return null;

        const original = app.getOriginalCard(scheme.id);

        if (original) {
            const copy = original.cloneNode(true);

            // Ensure every copied card has correct identifiers.
            copy.dataset.scheme = scheme.id;
            copy.dataset.category = scheme.category;

            const favouriteButton = copy.querySelector(
                ".scheme-favourite-btn"
            );

            if (favouriteButton) {
                favouriteButton.dataset.favourite = scheme.id;
                favouriteButton.setAttribute("aria-pressed", "false");
            }

            const detailsButton = copy.querySelector(
                ".scheme-view-details"
            );

            if (detailsButton) {
                detailsButton.dataset.schemeDetails = scheme.id;
            }

            return copy;
        }

        return app.createSchemeCard(scheme);
    };

    app.renderAllSchemes = function (selectedCategory) {
        const grid = document.getElementById("allSchemesModalGrid");
        const count = document.getElementById("allSchemesCount");
        const empty = document.getElementById("allSchemesEmpty");

        if (!grid) {
            console.warn("#allSchemesModalGrid not found.");
            return;
        }

        const schemes = Object.values(app.schemeDatabase);
        const category = selectedCategory || "all";

        const filteredSchemes = schemes.filter(function (scheme) {
            return category === "all" || scheme.category === category;
        });

        grid.innerHTML = "";

        filteredSchemes.forEach(function (scheme) {
            const card = app.createSchemeCopy(scheme);
            if (card) grid.appendChild(card);
        });

        if (count) {
            count.textContent = filteredSchemes.length;
        }

        if (empty) {
            empty.hidden = filteredSchemes.length > 0;
        }

        grid.dataset.activeCategory = category;

        // Refresh favourite appearance when that feature is initialized.
        if (typeof app.updateFavouriteButtons === "function") {
            app.updateFavouriteButtons();
        }
    };

    app.renderFeaturedCategory = function (category) {
        const grid = document.getElementById("featuredSchemesGrid");
        if (!grid) return;

        const cards = grid.querySelectorAll(".scheme-card");

        cards.forEach(function (card) {
            const matches =
                category === "all" ||
                card.dataset.category === category;

            card.hidden = !matches;
            card.style.display = matches ? "" : "none";
        });

        document.querySelectorAll(".scheme-category-filter").forEach(
            function (button) {
                const active = button.dataset.category === category;

                button.classList.toggle("active", active);
                button.setAttribute("aria-pressed", String(active));
            }
        );
    };

    // Featured section category filters.
    document.addEventListener("click", function (event) {
        const filter = event.target.closest(".scheme-category-filter");
        if (!filter) return;

        event.preventDefault();

        app.renderFeaturedCategory(
            filter.dataset.category || "all"
        );
    });

    // Initial category state.
    app.renderFeaturedCategory("all");

    console.log(
        "BAMS Schemes Part 2 loaded:",
        Object.keys(app.schemeDatabase).length,
        "schemes available."
    );

})();
/* =========================================================
   BAMS GOVERNMENT SCHEMES
   PART 3: MODAL OPEN / CLOSE SYSTEM
========================================================= */

(function () {
    "use strict";

    const app = window.BAMSchemes;
    if (!app) return;

    app.openModal = function (modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) {
            console.warn("Modal not found:", modalId);
            return;
        }

        // Close any other open scheme modal.
        document.querySelectorAll(".schemes-modal.is-open").forEach(
            function (openModal) {
                if (openModal !== modal) {
                    openModal.classList.remove("is-open");
                    openModal.setAttribute("aria-hidden", "true");
                }
            }
        );

        modal.classList.add("is-open");
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("schemes-modal-open");

        const panel = modal.querySelector(
            ".schemes-modal-panel"
        );

        if (panel) {
            panel.scrollTop = 0;
        }
    };

    app.closeModal = function (modal) {
        if (typeof modal === "string") {
            modal = document.getElementById(modal);
        }

        if (!modal) return;

        modal.classList.remove("is-open");
        modal.setAttribute("aria-hidden", "true");

        const anotherOpenModal = document.querySelector(
            ".schemes-modal.is-open"
        );

        if (!anotherOpenModal) {
            document.body.classList.remove("schemes-modal-open");
        }
    };

    app.closeAllModals = function () {
        document.querySelectorAll(".schemes-modal.is-open").forEach(
            function (modal) {
                app.closeModal(modal);
            }
        );

        document.body.classList.remove("schemes-modal-open");
    };

    // Open All Schemes modal.
    function openAllSchemes() {
        if (typeof app.renderAllSchemes === "function") {
            app.renderAllSchemes("all");
        }

        app.openModal("allSchemesModal");
    }

    document.addEventListener("click", function (event) {
        const exploreButton = event.target.closest(
            "#exploreAllSchemes, #exploreAllSchemesSecondary, #exploreSchemesFinal, #allSchemesShowAll"
        );

        if (exploreButton) {
            event.preventDefault();
            openAllSchemes();
            return;
        }

        // Close button inside any modal.
        const closeButton = event.target.closest("[data-close-modal]");

        if (closeButton) {
            event.preventDefault();

            const modal = closeButton.closest(".schemes-modal");

            if (modal) {
                app.closeModal(modal);
            } else {
                app.closeAllModals();
            }

            return;
        }

        // Close when clicking the modal backdrop.
        const modalBackdrop = event.target.closest(".schemes-modal");

        if (
            modalBackdrop &&
            event.target === modalBackdrop
        ) {
            app.closeModal(modalBackdrop);
        }
    });

    // Escape key closes open modal.
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            app.closeAllModals();
        }
    });

    console.log("BAMS Schemes Part 3 loaded successfully.");

})();
/* =========================================================
   BAMS GOVERNMENT SCHEMES
   PART 4: COMPLETE FAVOURITE SYSTEM
========================================================= */

(function () {
    "use strict";

    const app = window.BAMSchemes;
    if (!app) return;

    const STORAGE_KEY = "bam_government_scheme_favourites";

    // Read saved favourites safely.
    app.getFavourites = function () {
        try {
            const saved = JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );

            if (!Array.isArray(saved)) return [];

            return saved.filter(function (id) {
                return Boolean(app.getSchemeData(id));
            });
        } catch (error) {
            console.warn("Could not read favourites:", error);
            return [];
        }
    };

    // Save favourites in browser storage.
    app.saveFavourites = function (favourites) {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(favourites)
            );
        } catch (error) {
            console.error("Could not save favourites:", error);
        }
    };

    // Update every heart button on the page.
    app.updateFavouriteButtons = function () {
        const favourites = app.getFavourites();

        document.querySelectorAll(
            ".scheme-favourite-btn[data-favourite]"
        ).forEach(function (button) {
            const id = button.dataset.favourite;
            const isFavourite = favourites.includes(id);
            const icon = button.querySelector("i");

            button.classList.toggle("is-favourite", isFavourite);
            button.setAttribute(
                "aria-pressed",
                String(isFavourite)
            );

            button.setAttribute(
                "aria-label",
                isFavourite
                    ? "Remove from favourites"
                    : "Add to favourites"
            );

            button.title = isFavourite
                ? "Remove from favourites"
                : "Add to favourites";

            if (icon) {
                icon.classList.toggle("fa-solid", isFavourite);
                icon.classList.toggle("fa-regular", !isFavourite);
                icon.classList.toggle("fa-heart", true);
            }
        });

        // Update favourite counters.
        const count = favourites.length;

        [
            "heroFavouriteCount",
            "favouriteSchemesCount"
        ].forEach(function (id) {
            const element = document.getElementById(id);
            if (element) element.textContent = count;
        });
    };

    // Add or remove a scheme from favourites.
    app.toggleFavourite = function (schemeId) {
        if (!app.getSchemeData(schemeId)) return;

        let favourites = app.getFavourites();

        if (favourites.includes(schemeId)) {
            favourites = favourites.filter(function (id) {
                return id !== schemeId;
            });
        } else {
            favourites.push(schemeId);
        }

        app.saveFavourites(favourites);
        app.updateFavouriteButtons();
        app.renderFavouriteSchemes();

        return favourites.includes(schemeId);
    };

    // Render favourite schemes popup.
    app.renderFavouriteSchemes = function () {
        const grid = document.getElementById(
            "favouriteSchemesGrid"
        );

        const count = document.getElementById(
            "favouriteSchemesCount"
        );

        const empty = document.getElementById(
            "favouriteSchemesEmpty"
        );

        if (!grid) return;

        const favourites = app.getFavourites();

        grid.innerHTML = "";

        favourites.forEach(function (id) {
            const scheme = app.getSchemeData(id);
            if (!scheme) return;

            const card = app.createSchemeCopy(scheme);

            if (card) {
                grid.appendChild(card);
            }
        });

        if (count) {
            count.textContent = favourites.length;
        }

        if (empty) {
            empty.hidden = favourites.length > 0;
        }

        app.updateFavouriteButtons();
    };

    // Heart button click — works in featured, all schemes,
    // and favourite schemes sections.
    document.addEventListener("click", function (event) {
        const button = event.target.closest(
            ".scheme-favourite-btn[data-favourite]"
        );

        if (!button) return;

        event.preventDefault();
        event.stopPropagation();

        const schemeId = button.dataset.favourite;

        if (!schemeId) return;

        app.toggleFavourite(schemeId);
    });

    // Open Favourite Schemes popup.
    document.addEventListener("click", function (event) {
        const openButton = event.target.closest(
            "#openFavouriteSchemes"
        );

        if (openButton) {
            event.preventDefault();

            app.renderFavouriteSchemes();

            if (typeof app.openModal === "function") {
                app.openModal("favouriteSchemesModal");
            }
        }
    });

    // Clear all favourites.
    document.addEventListener("click", function (event) {
        const clearButton = event.target.closest(
            "#clearAllFavourites"
        );

        if (clearButton) {
            event.preventDefault();

            app.saveFavourites([]);
            app.renderFavouriteSchemes();
            app.updateFavouriteButtons();
        }
    });

    // Browse schemes from the favourites popup.
    document.addEventListener("click", function (event) {
        const browseButton = event.target.closest(
            "#browseSchemesFromFavourites"
        );

        if (browseButton) {
            event.preventDefault();

            if (typeof app.closeAllModals === "function") {
                app.closeAllModals();
            }

            if (typeof app.renderAllSchemes === "function") {
                app.renderAllSchemes("all");
            }

            if (typeof app.openModal === "function") {
                app.openModal("allSchemesModal");
            }
        }
    });

    // Initial saved state.
    app.updateFavouriteButtons();
    app.renderFavouriteSchemes();

    console.log("BAMS Schemes Part 4: Favourite system loaded.");

})();
/* =========================================================
   BAMS GOVERNMENT SCHEMES
   PART 5: SCHEME DETAILS POPUP
========================================================= */

(function () {
    "use strict";

    const app = window.BAMSchemes;
    if (!app) return;

    app.currentSchemeId = null;

    // Safely convert text, arrays and objects into readable text.
    app.formatSchemeText = function (value) {
        if (Array.isArray(value)) {
            return value.map(function (item) {
                return typeof item === "object"
                    ? Object.values(item).join(" ")
                    : String(item);
            });
        }

        if (value === null || value === undefined || value === "") {
            return [];
        }

        return [String(value)];
    };

    // Fill a list with scheme information.
    app.fillDetailsList = function (elementId, content) {
        const element = document.getElementById(elementId);
        if (!element) return;

        element.innerHTML = "";

        const items = app.formatSchemeText(content);

        if (!items.length) {
            const li = document.createElement("li");
            li.textContent = "Please check the official scheme website for details.";
            element.appendChild(li);
            return;
        }

        items.forEach(function (item) {
            const li = document.createElement("li");
            li.textContent = item;
            element.appendChild(li);
        });
    };

    // Open and display selected scheme details.
    app.showSchemeDetails = function (schemeId) {
        const scheme = app.getSchemeData(schemeId);

        if (!scheme) {
            console.warn("Scheme details not found:", schemeId);
            return;
        }

        app.currentSchemeId = schemeId;

        const title = document.getElementById("schemeDetailsTitle");
        const category = document.getElementById("schemeDetailsCategory");
        const description = document.getElementById(
            "schemeDetailsDescription"
        );
        const notice = document.getElementById("schemeDetailsNotice");
        const officialLink = document.getElementById(
            "schemeOfficialLink"
        );

        if (title) {
            title.textContent = scheme.name || "Government Scheme";
        }

        if (category) {
            category.textContent =
                scheme.categoryName || scheme.label || "Agriculture";
        }

        if (description) {
            description.textContent =
                scheme.overview ||
                scheme.description ||
                "Please visit the official website for complete information.";
        }

        app.fillDetailsList(
            "schemeDetailsBenefits",
            scheme.benefits
        );

        app.fillDetailsList(
            "schemeDetailsEligibility",
            scheme.eligibility
        );

        app.fillDetailsList(
            "schemeDetailsDocuments",
            scheme.documents
        );

        app.fillDetailsList(
            "schemeDetailsProcess",
            scheme.process
        );

        if (notice) {
            notice.textContent = scheme.notice || "";
            notice.hidden = !scheme.notice;
        }

        if (officialLink) {
            const officialPortals = {
                "pm-kisan": "https://pmkisan.gov.in/",
                "pmfby": "https://pmfby.gov.in/",
                "kcc": "https://www.myscheme.gov.in/",
                "pmksy": "https://pmksy.gov.in/",
                "aif": "https://agriinfra.dac.gov.in/",
                "mahadbt": "https://mahadbt.maharashtra.gov.in/Farmer/",
                "soil-health-card": "https://soilhealth.dac.gov.in/",
                "enam": "https://enam.gov.in/web/",
                "agriculture-mechanization": "https://agrimachinery.nic.in/",
                "pm-kusum": "https://pmkusum.mnre.gov.in/",
                "nmsa": "https://www.myscheme.gov.in/",
                "rkv y": "https://www.myscheme.gov.in/"
            };
            const portalUrl = officialPortals[schemeId];
            if (portalUrl) {
                officialLink.href = portalUrl;
                officialLink.target = "_blank";
                officialLink.rel = "noopener noreferrer";
                officialLink.hidden = false;
                officialLink.removeAttribute("aria-disabled");
            } else {
                officialLink.removeAttribute("href");
                officialLink.hidden = true;
                officialLink.setAttribute("aria-disabled", "true");
            }
        }

        // Update details popup favourite button.
        const favouriteButton = document.getElementById(
            "detailsFavouriteButton"
        );

        if (favouriteButton) {
            const isFavourite = app.getFavourites().includes(schemeId);

            favouriteButton.dataset.favourite = schemeId;
            favouriteButton.setAttribute(
                "aria-pressed",
                String(isFavourite)
            );

            favouriteButton.classList.toggle(
                "is-favourite",
                isFavourite
            );

            const icon = favouriteButton.querySelector("i");

            if (icon) {
                icon.classList.toggle("fa-solid", isFavourite);
                icon.classList.toggle("fa-regular", !isFavourite);
                icon.classList.add("fa-heart");
            }

            const buttonText = favouriteButton.querySelector(
                ".favourite-button-text"
            );

            if (buttonText) {
                buttonText.textContent = isFavourite
                    ? "Saved"
                    : "Add to Favourites";
            }
        }

        if (typeof app.openModal === "function") {
            app.openModal("schemeDetailsModal");
        }
    };

    // View Details button click.
    document.addEventListener("click", function (event) {
        const button = event.target.closest(
            ".scheme-view-details[data-scheme-details]"
        );

        if (!button) return;

        event.preventDefault();

        app.showSchemeDetails(
            button.dataset.schemeDetails
        );
    });

    // Details popup favourite button.
    document.addEventListener("click", function (event) {
        const button = event.target.closest(
            "#detailsFavouriteButton"
        );

        if (!button) return;

        event.preventDefault();

        const schemeId =
            button.dataset.favourite || app.currentSchemeId;

        if (!schemeId) return;

        if (typeof app.toggleFavourite === "function") {
            app.toggleFavourite(schemeId);

            const isFavourite = app.getFavourites().includes(schemeId);
            const icon = button.querySelector("i");

            button.setAttribute(
                "aria-pressed",
                String(isFavourite)
            );

            button.classList.toggle(
                "is-favourite",
                isFavourite
            );

            if (icon) {
                icon.classList.toggle("fa-solid", isFavourite);
                icon.classList.toggle("fa-regular", !isFavourite);
                icon.classList.add("fa-heart");
            }

            const buttonText = button.querySelector(
                ".favourite-button-text"
            );

            if (buttonText) {
                buttonText.textContent = isFavourite
                    ? "Saved"
                    : "Add to Favourites";
            }
        }
    });

    console.log("BAMS Schemes Part 5: Details system loaded.");

})();
/* =========================================================
   BAMS GOVERNMENT SCHEMES
   PART 6: CHECKLIST, FAQ, BACK TO TOP & INITIALIZATION
========================================================= */

(function () {
    "use strict";

    const app = window.BAMSchemes;
    if (!app) return;

    /* =========================================
       1. DOCUMENT CHECKLIST
    ========================================= */

    const CHECKLIST_KEY = "bam_scheme_document_checklist";

    app.loadChecklist = function () {
        try {
            const saved = JSON.parse(
                localStorage.getItem(CHECKLIST_KEY) || "{}"
            );

            return saved && typeof saved === "object" &&
                !Array.isArray(saved) ? saved : {};
        } catch (error) {
            return {};
        }
    };

    app.saveChecklist = function (data) {
        try {
            localStorage.setItem(
                CHECKLIST_KEY,
                JSON.stringify(data)
            );
        } catch (error) {
            console.error("Checklist save failed:", error);
        }
    };

    app.updateChecklistProgress = function () {
        const checklist = document.getElementById(
            "schemeChecklist"
        );

        if (!checklist) return;

        const checkboxes = checklist.querySelectorAll(
            'input[type="checkbox"]'
        );

        const total = checkboxes.length;
        const completed = checklist.querySelectorAll(
            'input[type="checkbox"]:checked'
        ).length;

        const percentage = total
            ? Math.round((completed / total) * 100)
            : 0;

        const progressText = document.getElementById(
            "checklistProgressText"
        );

        const progressCount = document.getElementById(
            "checklistProgressCount"
        );

        const progressBar = document.getElementById(
            "checklistProgressBar"
        );

        const progressTrack = document.getElementById(
            "checklistProgressTrack"
        );

        if (progressText) {
            progressText.textContent =
                completed + " of " + total + " completed";
        }

        if (progressCount) {
            progressCount.textContent = percentage + "%";
        }

        if (progressBar) {
            progressBar.style.width = percentage + "%";
        }

        if (progressTrack) {
            progressTrack.setAttribute(
                "aria-valuenow",
                String(percentage)
            );
        }
    };

    app.initializeChecklist = function () {
        const checklist = document.getElementById(
            "schemeChecklist"
        );

        if (!checklist) return;

        const saved = app.loadChecklist();

        checklist.querySelectorAll(
            'input[type="checkbox"]'
        ).forEach(function (checkbox) {
            const key = checkbox.value || checkbox.id;

            checkbox.checked = Boolean(saved[key]);

            const label = checkbox.closest(".checklist-item");

            if (label) {
                label.classList.toggle(
                    "is-completed",
                    checkbox.checked
                );
            }
        });

        app.updateChecklistProgress();
    };

    document.addEventListener("change", function (event) {
        const checkbox = event.target.closest(
            '#schemeChecklist input[type="checkbox"]'
        );

        if (!checkbox) return;

        const saved = app.loadChecklist();
        const key = checkbox.value || checkbox.id;

        saved[key] = checkbox.checked;

        app.saveChecklist(saved);

        const label = checkbox.closest(".checklist-item");

        if (label) {
            label.classList.toggle(
                "is-completed",
                checkbox.checked
            );
        }

        app.updateChecklistProgress();
    });

    const resetButton = document.getElementById(
        "resetDocumentChecklist"
    );

    if (resetButton) {
        resetButton.addEventListener("click", function () {
            app.saveChecklist({});
            app.initializeChecklist();
        });
    }

    /* =========================================
       2. FAQ ACCORDION
    ========================================= */

    document.addEventListener("click", function (event) {
        const question = event.target.closest(
            ".schemes-faq-question"
        );

        if (!question) return;

        const item = question.closest(".schemes-faq-item");
        if (!item) return;

        const answer = item.querySelector(
            ".schemes-faq-answer"
        );

        if (!answer) return;

        const wasOpen = item.classList.contains("active");

        document.querySelectorAll(
            ".schemes-faq-item"
        ).forEach(function (faqItem) {
            faqItem.classList.remove("active");

            const faqQuestion = faqItem.querySelector(
                ".schemes-faq-question"
            );

            const faqAnswer = faqItem.querySelector(
                ".schemes-faq-answer"
            );

            if (faqQuestion) {
                faqQuestion.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

            if (faqAnswer) {
                faqAnswer.style.maxHeight = null;
            }
        });

        if (!wasOpen) {
            item.classList.add("active");

            question.setAttribute(
                "aria-expanded",
                "true"
            );

            answer.style.maxHeight =
                answer.scrollHeight + "px";
        }
    });

    /* =========================================
       3. BACK TO TOP
    ========================================= */

    const backToTop = document.getElementById(
        "schemesBackToTop"
    );

    if (backToTop) {
        backToTop.addEventListener("click", function (event) {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });

        function updateBackToTop() {
            backToTop.classList.toggle(
                "is-visible",
                window.scrollY > 350
            );
        }

        window.addEventListener(
            "scroll",
            updateBackToTop,
            { passive: true }
        );

        updateBackToTop();
    }

    /* =========================================
       4. CURRENT YEAR
    ========================================= */

    const yearElement = document.getElementById(
        "schemesCurrentYear"
    );

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    /* =========================================
       5. INITIALIZE ALL SCHEME FEATURES
    ========================================= */

    app.initialize = function () {
        app.initializeChecklist();

        if (typeof app.updateFavouriteButtons === "function") {
            app.updateFavouriteButtons();
        }

        if (typeof app.renderFavouriteSchemes === "function") {
            app.renderFavouriteSchemes();
        }
    };

    app.initialize();

    console.log(
        "BAMS Government Schemes: All 6 JavaScript parts initialized."
    );

})();
/* =========================================================
   BAMS GOVERNMENT SCHEMES
   FINAL FIX: DISPLAY COMPLETE SCHEME COLLECTION
========================================================= */

(function () {
    "use strict";

    const app = window.BAMSchemes;

    if (!app || !app.schemeDatabase) {
        console.error("Government Schemes database not found.");
        return;
    }

    const grid = document.getElementById("allSchemesModalGrid");
    const count = document.getElementById("allSchemesCount");
    const empty = document.getElementById("allSchemesEmpty");

    if (!grid) {
        console.error("#allSchemesModalGrid not found in HTML.");
        return;
    }

    // Get every valid scheme from the database.
    function getAllSchemes() {
        return Object.values(app.schemeDatabase).filter(function (scheme) {
            return scheme &&
                scheme.id &&
                scheme.name &&
                scheme.category;
        });
    }

    // Render all scheme cards.
    app.renderAllSchemes = function (selectedCategory) {
        const category = selectedCategory || "all";

        const allSchemes = getAllSchemes();

        const schemes = allSchemes.filter(function (scheme) {
            return category === "all" ||
                scheme.category === category;
        });

        // Clear previous cards.
        grid.innerHTML = "";

        // Force the grid to display all cards.
        grid.style.display = "grid";
        grid.style.width = "100%";
        grid.style.maxWidth = "100%";
        grid.style.height = "auto";
        grid.style.maxHeight = "none";
        grid.style.overflow = "visible";

        // Create every card individually.
        schemes.forEach(function (scheme) {
            let card = null;

            if (typeof app.createSchemeCopy === "function") {
                card = app.createSchemeCopy(scheme);
            }

            if (!card && typeof app.createSchemeCard === "function") {
                card = app.createSchemeCard(scheme);
            }

            if (!card) {
                console.warn("Could not create card:", scheme.id);
                return;
            }

            // Correct scheme identifiers.
            card.dataset.scheme = scheme.id;
            card.dataset.category = scheme.category;
            card.hidden = false;
            card.style.display = "block";
            card.style.width = "100%";
            card.style.maxWidth = "100%";

            const favouriteButton = card.querySelector(
                ".scheme-favourite-btn"
            );

            if (favouriteButton) {
                favouriteButton.dataset.favourite = scheme.id;
            }

            const detailsButton = card.querySelector(
                ".scheme-view-details"
            );

            if (detailsButton) {
                detailsButton.dataset.schemeDetails = scheme.id;
            }

            grid.appendChild(card);
        });

        // Update actual rendered count.
        const renderedCount = grid.querySelectorAll(
            ".scheme-card"
        ).length;

        if (count) {
            count.textContent = renderedCount;
        }

        if (empty) {
            empty.hidden = renderedCount > 0;
        }

        grid.dataset.activeCategory = category;

        // Refresh favourite hearts.
        if (typeof app.updateFavouriteButtons === "function") {
            app.updateFavouriteButtons();
        }

        console.log(
            "Schemes rendered:",
            renderedCount,
            "of",
            allSchemes.length
        );
    };

    // Always show the complete collection when opening Explore All.
    document.addEventListener("click", function (event) {
        const button = event.target.closest(
            "#exploreAllSchemes, #exploreAllSchemesSecondary, #exploreSchemesFinal, #allSchemesShowAll"
        );

        if (!button) return;

        app.renderAllSchemes("all");
    });

    // Show all schemes when the Show All control is clicked.
    const showAllButton = document.getElementById(
        "allSchemesShowAll"
    );

    if (showAllButton) {
        showAllButton.addEventListener("click", function () {
            app.renderAllSchemes("all");
        });
    }

    console.log(
        "Final All Schemes Fix Loaded:",
        getAllSchemes().length,
        "schemes available."
    );

})();
/* ==========================================
   BHOSALE AGRO MART
   GOVERNMENT SCHEMES PAGE NAVIGATION FIX
========================================== */

(function () {
    "use strict";

    function initializeSchemesNavigation() {

        const menuButton = document.getElementById("menuToggle");
        const navigation = document.getElementById("mainNavigation");

        if (!menuButton || !navigation) {
            // Shared site navigation is initialized by shared-shell.js on this page.
            return;
        }

        // Avoid duplicate event listeners
        if (menuButton.dataset.schemesMenuReady === "true") return;
        menuButton.dataset.schemesMenuReady = "true";

        const menuIcon = menuButton.querySelector("i");

        function openMenu() {
            navigation.classList.add("active");
            menuButton.classList.add("active");

            menuButton.setAttribute("aria-expanded", "true");
            menuButton.setAttribute("aria-label", "Close navigation menu");

            if (menuIcon) {
                menuIcon.classList.remove("fa-bars");
                menuIcon.classList.add("fa-xmark");
            }
        }

        function closeMenu() {
            navigation.classList.remove("active");
            menuButton.classList.remove("active");

            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");

            if (menuIcon) {
                menuIcon.classList.remove("fa-xmark");
                menuIcon.classList.add("fa-bars");
            }
        }

        menuButton.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            if (navigation.classList.contains("active")) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        navigation.addEventListener("click", function (event) {
            const link = event.target.closest("a");

            if (!link) return;

            if (link.classList.contains("dropdown-toggle")) return;

            closeMenu();
        });

        const moreButton = navigation.querySelector(".dropdown-toggle");

        if (moreButton) {
            moreButton.addEventListener("click", function (event) {
                event.preventDefault();

                const dropdown = moreButton.closest(".nav-dropdown");

                if (dropdown) {
                    dropdown.classList.toggle("open");
                    dropdown.classList.toggle("dropdown-open");
                }
            });
        }

        document.addEventListener("click", function (event) {
            if (
                !navigation.contains(event.target) &&
                !menuButton.contains(event.target)
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                closeMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 900) {
                closeMenu();
            }
        });

        console.log("Government Schemes navigation initialized.");

    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeSchemesNavigation,
            { once: true }
        );
    } else {
        initializeSchemesNavigation();
    }

})();