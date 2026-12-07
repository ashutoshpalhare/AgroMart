
/* =========================================
   BHOSALE AGRO MART
   JAVASCRIPT PART 1 OF 4
   CORE PAGE FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        Array.from(parent.querySelectorAll(selector));

    /* =====================================
       1. PRELOADER
    ===================================== */

    const preloader = $("#agriPreloader");

    window.addEventListener("load", function () {
        if (preloader) {
            preloader.classList.add("hidden");

            setTimeout(function () {
                preloader.style.display = "none";
            }, 500);
        }
    });

    // Fallback if page load event has already completed
    if (document.readyState === "complete" && preloader) {
        preloader.classList.add("hidden");
        setTimeout(() => {
            preloader.style.display = "none";
        }, 500);
    }

    /* =====================================
       2. MOBILE NAVIGATION
    ===================================== */

    const menuToggle = $("#menuToggle");
    const mainNavigation = $("#mainNavigation");

    function closeMobileMenu() {
        if (!menuToggle || !mainNavigation) return;

        menuToggle.classList.remove("active");
        mainNavigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && mainNavigation) {
        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.addEventListener("click", function () {
            const isOpen = mainNavigation.classList.toggle("active");

            menuToggle.classList.toggle("active", isOpen);
            menuToggle.setAttribute("aria-expanded", String(isOpen));
        });

        $$("#mainNavigation a").forEach(function (link) {
            link.addEventListener("click", function () {
                closeMobileMenu();
            });
        });

        document.addEventListener("click", function (event) {
            const clickedInsideMenu =
                mainNavigation.contains(event.target) ||
                menuToggle.contains(event.target);

            if (!clickedInsideMenu) {
                closeMobileMenu();
            }
        });

        window.addEventListener("resize", function () {
            if (window.innerWidth > 850) {
                closeMobileMenu();
            }
        });
    }

    /* =====================================
       3. MORE DROPDOWN
    ===================================== */

    const moreDropdown = $("#moreDropdown");
    const moreDropdownToggle = $("#moreDropdownToggle");

    if (moreDropdown && moreDropdownToggle) {
        moreDropdownToggle.setAttribute("aria-expanded", "false");

        moreDropdownToggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            const isOpen = moreDropdown.classList.toggle("open");

            moreDropdownToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        document.addEventListener("click", function (event) {
            if (!moreDropdown.contains(event.target)) {
                moreDropdown.classList.remove("open");
                moreDropdownToggle.setAttribute("aria-expanded", "false");
            }
        });
    }

    /* =====================================
       4. LANGUAGE DROPDOWN
    ===================================== */

    const languageToggle = $("#languageToggle");
    const languageMenu = $("#languageMenu");

    if (languageToggle && languageMenu) {
        languageToggle.setAttribute("aria-expanded", "false");

        languageToggle.addEventListener("click", function (event) {
            event.preventDefault();
            event.stopPropagation();

            const wrapper = languageToggle.closest(".language-wrapper");
            if (!wrapper) return;

            const isOpen = wrapper.classList.toggle("open");

            languageToggle.setAttribute(
                "aria-expanded",
                String(isOpen)
            );
        });

        document.addEventListener("click", function (event) {
            const wrapper = languageToggle.closest(".language-wrapper");

            if (wrapper && !wrapper.contains(event.target)) {
                wrapper.classList.remove("open");
                languageToggle.setAttribute("aria-expanded", "false");
            }
        });

        $$("#languageMenu [data-language]").forEach(function (button) {
            button.addEventListener("click", function () {
                const selectedLanguage =
                    button.getAttribute("data-language");

                if (!selectedLanguage) return;

                $$("#languageMenu [data-language]").forEach(function (item) {
                    item.classList.toggle("active", item === button);
                });

                const wrapper = languageToggle.closest(".language-wrapper");

                if (wrapper) {
                    wrapper.classList.remove("open");
                }

                languageToggle.setAttribute("aria-expanded", "false");

                // Language selection is recorded on the page.
                // Actual translations require translated page content.
                document.documentElement.setAttribute(
                    "data-selected-language",
                    selectedLanguage
                );
            });
        });
    }

    /* =====================================
       5. MODAL SYSTEM
    ===================================== */

    const modalBackdrop = $("#agriModalBackdrop");
    const modals = $$(".agri-modal");

    let activeModal = null;
    let previousFocusedElement = null;

    function openAgriModal(modalId) {
        const modal = document.getElementById(modalId);

        if (!modal || !modalBackdrop) return;

        if (activeModal) {
            activeModal.classList.remove("active");
            activeModal.setAttribute("aria-hidden", "true");
        }

        previousFocusedElement = document.activeElement;
        activeModal = modal;

        modalBackdrop.classList.add("active");
        modal.classList.add("active");

        modalBackdrop.setAttribute("aria-hidden", "false");
        modal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const firstFocusable = $(
            "button, input, select, textarea, a[href]",
            modal
        );

        if (firstFocusable) {
            setTimeout(() => firstFocusable.focus(), 80);
        }
    }

    function closeAgriModal() {
        if (!modalBackdrop) return;

        modals.forEach(function (modal) {
            modal.classList.remove("active");
            modal.setAttribute("aria-hidden", "true");
        });

        modalBackdrop.classList.remove("active");
        modalBackdrop.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        activeModal = null;

        if (
            previousFocusedElement &&
            typeof previousFocusedElement.focus === "function"
        ) {
            previousFocusedElement.focus();
        }
    }

    // Make modal functions available to HTML buttons if needed.
    window.openAgriModal = openAgriModal;
    window.closeAgriModal = closeAgriModal;

    // Open buttons using data-open-modal
    $$("[data-open-modal]").forEach(function (button) {
        button.addEventListener("click", function () {
            const modalId = button.getAttribute("data-open-modal");
            openAgriModal(modalId);
        });
    });

    // Close buttons
    $$("[data-close-modal], .agri-modal-close").forEach(function (button) {
        button.addEventListener("click", function () {
            closeAgriModal();
        });
    });

    // Close by clicking backdrop
    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", function (event) {
            if (event.target === modalBackdrop) {
                closeAgriModal();
            }
        });
    }

    // Close with Escape key
    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && activeModal) {
            closeAgriModal();
        }
    });

    // Connect the 12 solution cards to their matching modals.
    const solutionModalIds = [
        "cropRecommendationModal",
        "soilHealthModal",
        "irrigationModal",
        "smartFarmingModal",
        "cropProtectionModal",
        "fertilizerModal",
        "cropDiseaseModal",
        "cropPlannerModal",
        "farmDashboardModal",
        "farmProfitModal",
        "weatherModal",
        "farmDashboardModal"
    ];

    $$(".agri-solution-card").forEach(function (card, index) {
        const button = $("button", card);
        const modalId = solutionModalIds[index];

        if (!button || !modalId) return;

        button.addEventListener("click", function () {
            openAgriModal(modalId);
        });
    });

    /* =====================================
       6. SOLUTION SEARCH
    ===================================== */

    const solutionSearch = $("#agriSolutionSearch");
    const clearSearchButton = $("#clearAgriSearch");
    const solutionCards = $$(".agri-solution-card");
    const noResults = $("#agriNoResults");

    let activeCategory = "all";

    function filterSolutions() {
        const searchTerm = solutionSearch
            ? solutionSearch.value.trim().toLowerCase()
            : "";

        let visibleCount = 0;

        solutionCards.forEach(function (card) {
            const category = (
                card.getAttribute("data-category") || ""
            ).toLowerCase();

            const cardText = card.textContent.toLowerCase();

            const matchesCategory =
                activeCategory === "all" ||
                category === activeCategory;

            const matchesSearch =
                !searchTerm || cardText.includes(searchTerm);

            const shouldShow = matchesCategory && matchesSearch;

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleCount++;
            }
        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }
    }

    if (solutionSearch) {
        solutionSearch.addEventListener("input", filterSolutions);
    }

    if (clearSearchButton) {
        clearSearchButton.addEventListener("click", function () {
            if (solutionSearch) {
                solutionSearch.value = "";
                solutionSearch.focus();
            }

            filterSolutions();
        });
    }

    /* =====================================
       7. CATEGORY FILTER BUTTONS
    ===================================== */

    const filterButtons = $$("#agriFilterWrapper button");

    filterButtons.forEach(function (button) {
        button.setAttribute(
            "aria-pressed",
            String(
                (button.getAttribute("data-filter") || "all") === "all"
            )
        );

        button.addEventListener("click", function () {
            activeCategory =
                button.getAttribute("data-filter") || "all";

            filterButtons.forEach(function (item) {
                const isActive = item === button;

                item.classList.toggle("active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            filterSolutions();
        });
    });

    /* =====================================
       8. RESET FILTERS
    ===================================== */

    function resetAgriFilters() {
        activeCategory = "all";

        if (solutionSearch) {
            solutionSearch.value = "";
        }

        filterButtons.forEach(function (button) {
            const isAll =
                (button.getAttribute("data-filter") || "all") === "all";

            button.classList.toggle("active", isAll);
            button.setAttribute("aria-pressed", String(isAll));
        });

        filterSolutions();
    }

    const resetFiltersButton = $("#resetAgriFilters");

    if (resetFiltersButton) {
        resetFiltersButton.addEventListener("click", resetAgriFilters);
    }

    /* =====================================
       9. EXPLORE SOLUTIONS BUTTON
    ===================================== */

  const exploreSolutionsBtn =
    document.getElementById("exploreSolutionsBtn");

if (exploreSolutionsBtn) {
    exploreSolutionsBtn.addEventListener("click", function () {
        const section = document.getElementById("agriSolutions");

        if (!section) return;

        const position =
            section.getBoundingClientRect().top +
            window.scrollY - 80;

        window.scrollTo({
            top: position,
            behavior: "smooth"
        });
    });
}
    /* =====================================
       10. HEADER SCROLL EFFECT
    ===================================== */

    const siteHeader = $("#siteHeader");

    function updateHeader() {
        if (!siteHeader) return;

        siteHeader.classList.toggle(
            "scrolled",
            window.scrollY > 40
        );
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    /* =====================================
       11. BACK TO TOP
    ===================================== */

    const backToTop = $("#agriBackToTop");

    function updateBackToTop() {
        if (!backToTop) return;

        backToTop.classList.toggle(
            "visible",
            window.scrollY > 350
        );
    }

    window.addEventListener("scroll", updateBackToTop, {
        passive: true
    });

    if (backToTop) {
        backToTop.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    updateBackToTop();

    /* =====================================
       12. FOOTER COPYRIGHT YEAR
    ===================================== */

    const copyrightYear = $("#agriCopyrightYear");

    if (copyrightYear) {
        copyrightYear.textContent = new Date().getFullYear();
    }

    // Initial solution display
    filterSolutions();
});

/* =========================================
   JAVASCRIPT PART 2 OF 4
   AGRICULTURE FORMS + CALCULATORS
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    /* =====================================
       1. COMMON RESULT HELPER
    ===================================== */

    function showAgriResult(element, title, message) {
        if (!element) return;

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = message;

        element.replaceChildren(heading, paragraph);
        element.classList.add("active");
    }

    function getFormValue(form, selector) {
        const field = $(selector, form);
        return field ? field.value.trim() : "";
    }

    /* =====================================
       2. CROP RECOMMENDATION FORM
    ===================================== */

    const cropForm = $("#cropRecommendationForm");
    const cropResult = $("#cropRecommendationResult");

    if (cropForm) {
        cropForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const location = getFormValue(cropForm, "#cropLocation");
            const season = getFormValue(cropForm, "#cropSeason");
            const soil = getFormValue(cropForm, "#cropSoil");
            const area = getFormValue(cropForm, "#cropArea");

            if (!location || !season || !soil || !area) {
                showAgriResult(
                    cropResult,
                    "Details Required",
                    "Please fill in all the fields before submitting."
                );
                return;
            }

            const message =
                "Your entered details are displayed below for this page session only; they are not saved or sent. " +
                "Location: " + location +
                ". Season: " + season +
                ". Soil type: " + soil +
                ". Farm area: " + area +
                ". This tool does not generate crop recommendations. Confirm rainfall, water availability, " +
                "soil test results, local crop suitability and agricultural guidance before deciding.";

            showAgriResult(
                cropResult,
                "Crop Planning Details",
                message
            );
        });
    }

    /* =====================================
       3. SOIL HEALTH FORM
    ===================================== */

    const soilForm = $("#soilHealthForm");
    const soilResult = $("#soilHealthResult");

    if (soilForm) {
        soilForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const phValue = Number(getFormValue(soilForm, "#soilPH"));
            const soilType = getFormValue(soilForm, "#soilType");
            const notes = getFormValue(soilForm, "#soilNotes");

            if (
                !Number.isFinite(phValue) ||
                phValue < 0 ||
                phValue > 14 ||
                !soilType
            ) {
                showAgriResult(
                    soilResult,
                    "Check Your Details",
                    "Enter a valid soil pH between 0 and 14 and select a soil type."
                );
                return;
            }

            let phMessage = "";

            if (phValue < 6.5) {
                phMessage = "The entered pH is acidic.";
            } else if (phValue <= 7.5) {
                phMessage = "The entered pH is near neutral.";
            } else {
                phMessage = "The entered pH is alkaline.";
            }

            const message =
                phMessage +
                " Selected soil type: " + soilType +
                ". Notes: " + (notes || "None provided") +
                ". This is a basic pH classification, not a complete soil diagnosis. " +
                "Use a laboratory soil test and local agricultural advice before making soil treatment decisions.";

            showAgriResult(
                soilResult,
                "Soil Details Recorded",
                message
            );
        });
    }

    /* =====================================
       4. IRRIGATION WATER CALCULATOR
    ===================================== */

    const irrigationForm = $("#irrigationForm");
    const irrigationResult = $("#irrigationResult");

    if (irrigationForm) {
        irrigationForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const area = Number(
                getFormValue(irrigationForm, "#irrigationArea")
            );

            const depth = Number(
                getFormValue(irrigationForm, "#irrigationDepth")
            );

            if (
                !Number.isFinite(area) ||
                !Number.isFinite(depth) ||
                area <= 0 ||
                depth <= 0
            ) {
                showAgriResult(
                    irrigationResult,
                    "Invalid Values",
                    "Enter a valid farm area and water depth greater than zero."
                );
                return;
            }

            if (area > 100000 || depth > 10000) {
                showAgriResult(
                    irrigationResult,
                    "Values Too Large",
                    "Please check the entered area and depth."
                );
                return;
            }

            // 1 acre = 4046.8564224 square metres
            // 1 mm water depth = 0.001 metre
            const areaSquareMetres = area * 4046.8564224;
            const volumeCubicMetres =
                areaSquareMetres * (depth / 1000);

            const volumeLitres = volumeCubicMetres * 1000;

            const message =
                "Farm area: " + area.toLocaleString("en-IN") +
                " acres. Entered water depth: " + depth +
                " mm. Calculated water volume: " +
                Math.round(volumeCubicMetres).toLocaleString("en-IN") +
                " cubic metres, approximately " +
                Math.round(volumeLitres).toLocaleString("en-IN") +
                " litres. This is a mathematical estimate based only on the values entered. " +
                "Actual irrigation needs depend on crop, soil, rainfall and field conditions.";

            showAgriResult(
                irrigationResult,
                "Water Volume Calculation",
                message
            );
        });
    }

    /* =====================================
       5. FERTILIZER INFORMATION FORM
    ===================================== */

    const fertilizerForm = $("#fertilizerForm");
    const fertilizerResult = $("#fertilizerResult");

    if (fertilizerForm) {
        fertilizerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const crop = getFormValue(
                fertilizerForm,
                "#fertilizerCrop"
            );

            const stage = getFormValue(
                fertilizerForm,
                "#fertilizerStage"
            );

            const notes = getFormValue(
                fertilizerForm,
                "#fertilizerNotes"
            );

            if (!crop || !stage) {
                showAgriResult(
                    fertilizerResult,
                    "Details Required",
                    "Please enter the crop and select its growth stage."
                );
                return;
            }

            const message =
                "Crop: " + crop +
                ". Growth stage: " + stage +
                ". Additional notes: " + (notes || "None provided") +
                ". These details are displayed for this page session only and are not saved. This tool does not calculate fertilizer type or quantity. " +
                "Use a soil test, crop requirements and local agricultural recommendations before applying fertilizer.";

            showAgriResult(
                fertilizerResult,
                "Fertilizer Planning Details",
                message
            );
        });
    }

});

/* =========================================
   JAVASCRIPT PART 3 OF 4
   DISEASE PREVIEW + PLANNER + DASHBOARD
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    function showResult(element, title, message) {
        if (!element) return;

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = message;

        element.replaceChildren(heading, paragraph);
        element.classList.add("active");
    }

    function valueOf(form, selector) {
        const field = $(selector, form);
        return field ? field.value.trim() : "";
    }

    /* =====================================
       1. CROP IMAGE PREVIEW
    ===================================== */

    const diseaseImage = $("#cropDiseaseImage");
    const diseasePreview = $("#cropDiseasePreview");
    const diseaseNotes = $("#cropDiseaseNotes");
    const diseaseForm = $("#cropDiseaseForm");
    const diseaseResult = $("#cropDiseaseResult");

    let currentPreviewUrl = null;

    if (diseaseImage && diseasePreview) {
        diseaseImage.addEventListener("change", function () {
            const file = diseaseImage.files &&
                diseaseImage.files[0];

            if (currentPreviewUrl) {
                URL.revokeObjectURL(currentPreviewUrl);
                currentPreviewUrl = null;
            }

            diseasePreview.removeAttribute("src");
            diseasePreview.classList.remove("active");

            if (!file) return;

            if (!file.type.startsWith("image/")) {
                diseaseImage.value = "";

                showResult(
                    diseaseResult,
                    "Invalid File",
                    "Please select a valid image file."
                );
                return;
            }

            const maxSize = 8 * 1024 * 1024;

            if (file.size > maxSize) {
                diseaseImage.value = "";

                showResult(
                    diseaseResult,
                    "Image Too Large",
                    "Please select an image smaller than 8 MB."
                );
                return;
            }

            currentPreviewUrl = URL.createObjectURL(file);
            diseasePreview.src = currentPreviewUrl;
            diseasePreview.classList.add("active");
        });
    }

    if (diseaseForm) {
        diseaseForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const notes = diseaseNotes
                ? diseaseNotes.value.trim()
                : "";

            const file = diseaseImage &&
                diseaseImage.files &&
                diseaseImage.files[0];

            if (!file && !notes) {
                showResult(
                    diseaseResult,
                    "Information Required",
                    "Please select a crop image or enter observations."
                );
                return;
            }

            showResult(
                diseaseResult,
                "Crop Observations Recorded",
                "Your image and notes are available for your review on this page. " +
                "This tool does not diagnose crop diseases. For identification and treatment guidance, " +
                "consult a qualified agricultural expert or local agriculture department."
            );
        });
    }

    /* =====================================
       2. CROP PLANNER
    ===================================== */

    const plannerForm = $("#cropPlannerForm");
    const plannerList = $("#cropPlannerList");
    const plannerResult = $("#cropPlannerResult");

    const plannerTasks = [];

    function renderPlannerTasks() {
        if (!plannerList) return;

        plannerList.replaceChildren();

        if (plannerTasks.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "No farm activities added yet.";
            plannerList.appendChild(emptyMessage);
            return;
        }

        plannerTasks.forEach(function (task, index) {
            const item = document.createElement("div");
            item.className = "agri-planner-item";

            const details = document.createElement("span");
            details.textContent =
                task.crop + " — " +
                task.activity + " — " +
                task.date;

            const removeButton = document.createElement("button");
            removeButton.type = "button";
            removeButton.textContent = "Remove";
            removeButton.setAttribute(
                "aria-label",
                "Remove farm activity " + (index + 1)
            );

            removeButton.addEventListener("click", function () {
                plannerTasks.splice(index, 1);
                renderPlannerTasks();
            });

            item.append(details, removeButton);
            plannerList.appendChild(item);
        });
    }

    if (plannerForm) {
        renderPlannerTasks();

        plannerForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const crop = valueOf(plannerForm, "#plannerCrop");
            const activity = valueOf(
                plannerForm,
                "#plannerActivity"
            );
            const date = valueOf(plannerForm, "#plannerDate");

            if (!crop || !activity || !date) {
                showResult(
                    plannerResult,
                    "Details Required",
                    "Please complete all planner fields."
                );
                return;
            }

            plannerTasks.push({
                crop: crop,
                activity: activity,
                date: date
            });

            renderPlannerTasks();

            showResult(
                plannerResult,
                "Activity Added",
                "Your farm activity has been added to this page-session planner. It will be cleared when the page is refreshed or closed."
            );

            plannerForm.reset();
        });
    }

    /* =====================================
       3. FARM DASHBOARD
    ===================================== */

    const dashboardForm = $("#farmDashboardForm");
    const dashboardResult = $("#farmDashboardResult");

    if (dashboardForm) {
        dashboardForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const farmer = valueOf(
                dashboardForm,
                "#dashboardFarmer"
            );

            const farm = valueOf(
                dashboardForm,
                "#dashboardFarm"
            );

            const area = valueOf(
                dashboardForm,
                "#dashboardArea"
            );

            const crop = valueOf(
                dashboardForm,
                "#dashboardCrop"
            );

            if (!farmer || !area) {
                showResult(
                    dashboardResult,
                    "Details Required",
                    "Please complete all dashboard fields."
                );
                return;
            }

            showResult(
                dashboardResult,
                "Farm Details",
                "Farmer: " + farmer +
                ". Farm name: " + (farm || "Not provided") +
                ". Farm area: " + area +
                ". Main crop: " + (crop || "Not provided") +
                ". Your entered farm details are displayed here for this session only and are not saved."
            );
        });
    }

    /* =====================================
       4. FARM PROFIT CALCULATOR
    ===================================== */

    const profitForm = $("#farmProfitForm");
    const profitResult = $("#farmProfitResult");

    if (profitForm) {
        profitForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const income = Number(
                valueOf(profitForm, "#profitIncome")
            );

            const seeds = Number(
                valueOf(profitForm, "#profitSeeds")
            );

            const fertilizer = Number(
                valueOf(profitForm, "#profitFertilizer")
            );

            const labour = Number(
                valueOf(profitForm, "#profitLabour")
            );

            const values = [
                income,
                seeds,
                fertilizer,
                labour
            ];

            const validValues = values.every(function (value) {
                return Number.isFinite(value) && value >= 0;
            });

            if (!validValues) {
                showResult(
                    profitResult,
                    "Invalid Values",
                    "Enter valid non-negative amounts in all fields."
                );
                return;
            }

            const totalExpenses =
                seeds + fertilizer + labour;

            const estimatedProfit =
                income - totalExpenses;

            const formatCurrency = function (amount) {
                return "₹" + amount.toLocaleString("en-IN", {
                    maximumFractionDigits: 2
                });
            };

            const heading = document.createElement("h3");
            heading.textContent = "Farm Financial Summary";

            const incomeLine = document.createElement("p");
            incomeLine.textContent =
                "Total income: " + formatCurrency(income);

            const expensesLine = document.createElement("p");
            expensesLine.textContent =
                "Total listed expenses: " +
                formatCurrency(totalExpenses);

            const profitLine = document.createElement("p");
            profitLine.textContent =
                (estimatedProfit >= 0
                    ? "Estimated surplus: "
                    : "Estimated shortfall: ") +
                formatCurrency(Math.abs(estimatedProfit));

            const note = document.createElement("p");
            note.textContent =
                "This is a basic calculation using only the amounts entered. " +
                "Other farm costs, taxes and losses may not be included.";

            if (profitResult) {
                profitResult.replaceChildren(
                    heading,
                    incomeLine,
                    expensesLine,
                    profitLine,
                    note
                );

                profitResult.classList.add("active");
            }
        });
    }

});

/* =========================================
   JAVASCRIPT PART 4 OF 4
   WEATHER + FINAL PAGE FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", function () {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    /* =====================================
       1. WEATHER NOTES FORM
    ===================================== */

    const weatherForm = $("#weatherForm");
    const weatherResult = $("#weatherResult");

    if (weatherForm) {
        weatherForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const locationField = $("#weatherLocation", weatherForm);
            const conditionField = $("#weatherCondition", weatherForm);

            const location = locationField
                ? locationField.value.trim()
                : "";

            const condition = conditionField
                ? conditionField.value.trim()
                : "";

            if (!location || !condition) {
                if (weatherResult) {
                    const message = document.createElement("p");
                    message.textContent =
                        "Please enter a location and weather observation.";

                    weatherResult.replaceChildren(message);
                    weatherResult.classList.add("active");
                }
                return;
            }

            if (weatherResult) {
                const heading = document.createElement("h3");
                heading.textContent = "Weather Note (This Session)";

                const locationText = document.createElement("p");
                locationText.textContent = "Location: " + location;

                const conditionText = document.createElement("p");
                conditionText.textContent =
                    "Observation: " + condition;

                const note = document.createElement("p");
                note.textContent =
                    "This is a manually entered observation, not a live forecast. It is displayed for this page session only and is not saved.";

                weatherResult.replaceChildren(
                    heading,
                    locationText,
                    conditionText,
                    note
                );

                weatherResult.classList.add("active");
            }
        });
    }

    /* =====================================
       2. SMART FARMING INFORMATION
    ===================================== */

    const smartFarmingModal = $("#smartFarmingModal");

    if (smartFarmingModal) {
        const smartList = $("ul", smartFarmingModal);

        if (smartList) {
            smartList.setAttribute(
                "aria-label",
                "Smart farming information"
            );
        }
    }

    /* =====================================
       3. CROP PROTECTION INFORMATION
    ===================================== */

    const cropProtectionModal = $("#cropProtectionModal");

    if (cropProtectionModal) {
        const protectionList = $("ul", cropProtectionModal);

        if (protectionList) {
            protectionList.setAttribute(
                "aria-label",
                "Crop protection information"
            );
        }
    }

    /* =====================================
       4. FORM RESET RESULT CLEANUP
    ===================================== */

    document.querySelectorAll(".agri-modal form").forEach(
        function (form) {
            form.addEventListener("reset", function () {
                const modal = form.closest(".agri-modal");

                if (!modal) return;

                setTimeout(function () {
                    modal.querySelectorAll('[id$="Result"]').forEach(
                        function (result) {
                            result.classList.remove("active");
                            result.replaceChildren();
                        }
                    );
                }, 0);
            });
        }
    );

    /* =====================================
       5. PREVENT EMPTY HASH LINKS
    ===================================== */

    document.querySelectorAll('a[href="#"]').forEach(
        function (link) {
            link.addEventListener("click", function (event) {
                event.preventDefault();
            });
        }
    );

    /* =====================================
       6. IMAGE ERROR FALLBACK
    ===================================== */

    document.querySelectorAll(".agri-app img").forEach(
        function (image) {
            image.addEventListener("error", function () {
                const wrapper = image.closest(
                    ".agri-hero-image-wrapper"
                );

                if (wrapper) {
                    wrapper.classList.add("agri-image-fallback");
                }

                image.style.display = "none";
            });
        }
    );

    /* =====================================
       7. MODAL ACCESSIBILITY DEFAULTS
    ===================================== */

    document.querySelectorAll(".agri-modal").forEach(
        function (modal) {
            modal.setAttribute("aria-hidden", "true");
            modal.setAttribute("role", "dialog");
            modal.setAttribute("aria-modal", "true");
        }
    );

    const backdrop = $("#agriModalBackdrop");

    if (backdrop) {
        backdrop.setAttribute("aria-hidden", "true");
    }

    /* =====================================
       8. FINAL PAGE INITIALIZATION
    ===================================== */

    document.documentElement.classList.add(
        "agri-page-initialized"
    );

});
