
/* =========================================
   BHOSALE AGRO MART - JAVASCRIPT
   PART 1: MENU, PANELS & POPUPS
========================================= */

(() => {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    const $$ = (selector, parent = document) =>
        [...parent.querySelectorAll(selector)];

    // ---------- MENU SYSTEM ----------

    const menuToggle = $("#bamMenuToggle");
    const menuClose = $("#bamMenuClose");
    const menuOverlay = $("#bamMenuOverlay");
    const navigation = $("#bamNavigationDrawer");
    const menuSearch = $("#bamMenuSearch");
    let previousMenuFocus = null;

    function openMenu() {
        previousMenuFocus = document.activeElement;
        if (!navigation) return;

        navigation.classList.add("active");
        menuOverlay?.classList.add("active");

        navigation.setAttribute("aria-hidden", "false");
        menuToggle?.setAttribute("aria-expanded", "true");
        document.body.classList.add("menu-open");
        menuSearch?.focus({ preventScroll: true });
    }

    function closeMenu() {
        if (!navigation) return;

        navigation.classList.remove("active");
        menuOverlay?.classList.remove("active");

        navigation.setAttribute("aria-hidden", "true");
        menuToggle?.setAttribute("aria-expanded", "false");
        document.body.classList.remove("menu-open");
        previousMenuFocus?.focus?.();
    }

    menuToggle?.addEventListener("click", () => {
        navigation?.classList.contains("active") ? closeMenu() : openMenu();
    });
    menuClose?.addEventListener("click", closeMenu);
    menuOverlay?.addEventListener("click", closeMenu);

    // Close menu after clicking a navigation link
    $$("#bamMainNavigation a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

    // Menu search
    menuSearch?.addEventListener("input", () => {
        const searchText = menuSearch.value.trim().toLowerCase();

        let visibleCount = 0;
        $("#bamMainNavigation .nav-link").forEach(link => {
            const match = link.textContent.toLowerCase().includes(searchText);
            link.hidden = !match;
            if (match) visibleCount++;
        });
        let empty = $("#bamMenuNoResults");
        if (!empty) {
            empty = document.createElement("p");
            empty.id = "bamMenuNoResults";
            empty.className = "bam-menu-no-results";
            empty.setAttribute("role", "status");
            navigation?.querySelector("nav")?.insertAdjacentElement("afterend", empty);
        }
        if (empty) {
            empty.textContent = "No matching pages found.";
            empty.hidden = !searchText || visibleCount > 0;
        }
    });

    // ---------- CONTENT PANELS ----------

    const panelStack = [];

    function hideAllPanels() {
        $$(".content-panel, .standalone-panel").forEach(panel => {
            panel.classList.remove("active");
            panel.hidden = true;
        });
    }

    function openPanel(panelId, sourcePanel = null) {
        const panel = document.getElementById(panelId);

        if (!panel) {
            console.warn("Panel not found:", panelId);
            return;
        }

        const currentPanel = sourcePanel ||
            $(".content-panel.active, .standalone-panel.active");

        if (currentPanel && currentPanel.id !== panelId) {
            panelStack.push(currentPanel.id);
        }

        hideAllPanels();

        panel.hidden = false;
        panel.classList.add("active");

        panel.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    function closeCurrentPanel() {
        const current = $(".content-panel.active, .standalone-panel.active");

        if (current) {
            current.classList.remove("active");
            current.hidden = true;
        }

        const previousId = panelStack.pop();

        if (previousId) {
            const previousPanel = document.getElementById(previousId);

            if (previousPanel) {
                previousPanel.hidden = false;
                previousPanel.classList.add("active");

                previousPanel.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                return;
            }
        }

        $("#heroSection")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    // Open panel buttons
    document.addEventListener("click", event => {
        const trigger = event.target.closest("[data-panel-open]");

        if (trigger) {
            const panelId = trigger.dataset.panelOpen;
            const parentPanel = trigger.closest(".content-panel, .standalone-panel");

            openPanel(panelId, parentPanel);
        }

        if (event.target.closest("[data-panel-close]")) {
            closeCurrentPanel();
        }
    });

    // Back to home floating button
    $("#backToHome")?.addEventListener("click", () => {
        panelStack.length = 0;
        hideAllPanels();

        $("#heroSection")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // ---------- POPUP SYSTEM ----------

    const popupOverlay = $("#popupOverlay");

    function openPopup(popupId) {
        const popup = document.getElementById(popupId);

        if (!popup || !popupOverlay) {
            console.warn("Popup not found:", popupId);
            return;
        }

        $$(".site-popup").forEach(item => {
            item.hidden = true;
            item.classList.remove("active");
        });

        popupOverlay.hidden = false;
        popup.hidden = false;

        popupOverlay.classList.add("active");
        popup.classList.add("active");

        document.body.classList.add("popup-open");

        const firstInput = $("input, select, textarea", popup);

        setTimeout(() => firstInput?.focus(), 100);
    }

    function closePopup() {
        if (!popupOverlay) return;

        popupOverlay.classList.remove("active");

        $$(".site-popup").forEach(popup => {
            popup.classList.remove("active");
            popup.hidden = true;
        });

        popupOverlay.hidden = true;
        document.body.classList.remove("popup-open");
    }

    // Open popup buttons
    document.addEventListener("click", event => {
        const trigger = event.target.closest("[data-popup-open]");

        if (trigger) {
            openPopup(trigger.dataset.popupOpen);
        }

        if (event.target.closest("[data-popup-close]")) {
            closePopup();
        }
    });

    // Close popup when clicking outside its content
    popupOverlay?.addEventListener("click", event => {
        if (event.target === popupOverlay) {
            closePopup();
        }
    });

    // Keep keyboard focus inside the navigation drawer while it is open.
    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            closeMenu();
            if (popupOverlay && !popupOverlay.hidden) closePopup();
            return;
        }
        if (event.key !== "Tab" || !navigation?.classList.contains("active")) return;
        const focusable = [...navigation.querySelectorAll(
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

    // Make functions available to other parts
    window.BAM = window.BAM || {};

    window.BAM.openPanel = openPanel;
    window.BAM.closePanel = closeCurrentPanel;
    window.BAM.openPopup = openPopup;
    window.BAM.closePopup = closePopup;

})();

/* =========================================
   PART 2: SLIDERS & FARMING TOOLS
========================================= */

(() => {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    // ---------- HERO SLIDER ----------

    const heroImages = [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1920&q=85",
        "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1920&q=85",
        "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1920&q=85"
    ];

    let heroIndex = 0;
    const heroImage = $(".hero-image-active");

    function changeHeroSlide(direction) {
        if (!heroImage) return;

        heroIndex = (heroIndex + direction + heroImages.length)
            % heroImages.length;

        heroImage.style.backgroundImage =
            `url("${heroImages[heroIndex]}")`;

        const slideNumber = $(".hero-bottom-info > span");

        if (slideNumber) {
            slideNumber.textContent =
                `0${heroIndex + 1} / BHOSALE AGRO MART`;
        }
    }

    $("#heroNext")?.addEventListener("click", () => {
        changeHeroSlide(1);
    });

    $("#heroPrev")?.addEventListener("click", () => {
        changeHeroSlide(-1);
    });

    // Automatic movement is disabled for visitors who request reduced motion.
    const prefersReducedMotion = window.matchMedia?.(
        "(prefers-reduced-motion: reduce)"
    ).matches ?? false;

    let heroTimer = prefersReducedMotion
        ? null
        : window.setInterval(() => changeHeroSlide(1), 6000);

    // Manual navigation gives control back to the visitor and pauses autoplay.
    [$("#heroNext"), $("#heroPrev")].forEach(button => {
        button?.addEventListener("click", () => {
            if (heroTimer !== null) {
                window.clearInterval(heroTimer);
                heroTimer = null;
            }
        });
    });

    // Avoid background animation while the page is not visible.
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && heroTimer !== null) {
            window.clearInterval(heroTimer);
            heroTimer = null;
        }
    });

    // ---------- TESTIMONIAL / CONTENT SLIDER ----------

    const messages = [
        {
            text: "Your farming journey deserves reliable information and thoughtful support.",
            author: "Bhosale Agro Mart"
        },
        {
            text: "Explore agricultural products, knowledge and modern farming solutions.",
            author: "Bhosale Agro Mart"
        },
        {
            text: "Growing together through knowledge, service and agricultural innovation.",
            author: "Bhosale Agro Mart"
        }
    ];

    let messageIndex = 0;

    function showMessage() {
        const container = $("#testimonialContent");
        if (!container) return;

        const message = messages[messageIndex];

        const paragraph = document.createElement("p");
        paragraph.textContent = message.text;

        const author = document.createElement("strong");
        author.textContent = message.author;

        container.replaceChildren();

        const quoteIcon = document.createElement("i");
        quoteIcon.className = "fa-solid fa-quote-left";

        container.append(quoteIcon, paragraph, author);
    }

    $("#testimonialNext")?.addEventListener("click", () => {
        messageIndex = (messageIndex + 1) % messages.length;
        showMessage();
    });

    $("#testimonialPrev")?.addEventListener("click", () => {
        messageIndex =
            (messageIndex - 1 + messages.length) % messages.length;

        showMessage();
    });

    // ---------- FARMING COST CALCULATOR ----------

    $("#calculateFarmCost")?.addEventListener("click", () => {
        const land = Number($("#landCost")?.value || 0);
        const seed = Number($("#seedCost")?.value || 0);
        const other = Number($("#otherCost")?.value || 0);

        const result = $("#farmCostResult");

        if (!result) return;

        if (
            !Number.isFinite(land) ||
            !Number.isFinite(seed) ||
            !Number.isFinite(other) ||
            land < 0 || seed < 0 || other < 0
        ) {
            result.textContent = "Please enter valid non-negative amounts.";
            return;
        }

        const total = land + seed + other;

        result.textContent =
            `Estimated Total Cost: ₹${total.toLocaleString("en-IN", {
                maximumFractionDigits: 2
            })}`;
    });

    // ---------- AGRO KNOWLEDGE QUIZ ----------

    const quizQuestions = [
        {
            question: "Which part of a plant usually absorbs water from soil?",
            options: ["Leaf", "Root", "Flower", "Fruit"],
            answer: 1
        },
        {
            question: "Which nutrient is commonly associated with leafy growth?",
            options: ["Nitrogen", "Sand", "Salt", "Wax"],
            answer: 0
        },
        {
            question: "What is crop rotation?",
            options: [
                "Growing only one crop forever",
                "Changing crops grown in a field over seasons",
                "Removing all plants",
                "Watering crops at night"
            ],
            answer: 1
        },
        {
            question: "Which practice can help conserve soil?",
            options: [
                "Leaving soil bare",
                "Soil erosion",
                "Cover cropping",
                "Removing all vegetation"
            ],
            answer: 2
        },
        {
            question: "What does irrigation provide to crops?",
            options: ["Water", "Plastic", "Paint", "Metal"],
            answer: 0
        }
    ];

    let quizIndex = 0;
    let quizScore = 0;
    let quizFinished = false;

    const quizContent = $("#quizContent");

    function renderQuiz() {
        if (!quizContent) return;

        if (quizIndex >= quizQuestions.length) {
            quizFinished = true;

            quizContent.replaceChildren();

            const heading = document.createElement("h3");
            heading.textContent = "Quiz Completed!";

            const score = document.createElement("p");
            score.textContent =
                `Your score: ${quizScore} / ${quizQuestions.length}`;

            const restart = document.createElement("button");
            restart.type = "button";
            restart.className = "primary-btn";
            restart.textContent = "Try Again";

            restart.addEventListener("click", startQuiz);

            quizContent.append(heading, score, restart);
            return;
        }

        const current = quizQuestions[quizIndex];

        quizContent.replaceChildren();

        const progress = document.createElement("p");
        progress.textContent =
            `Question ${quizIndex + 1} of ${quizQuestions.length}`;

        const question = document.createElement("h3");
        question.textContent = current.question;

        quizContent.append(progress, question);

        current.options.forEach((option, index) => {
            const button = document.createElement("button");

            button.type = "button";
            button.className = "quiz-option";
            button.textContent = option;

            button.addEventListener("click", () => {
                if (index === current.answer) {
                    quizScore++;
                }

                quizIndex++;
                renderQuiz();
            });

            quizContent.append(button);
        });
    }

    function startQuiz() {
        quizIndex = 0;
        quizScore = 0;
        quizFinished = false;
        renderQuiz();
    }

    $("#startQuiz")?.addEventListener("click", startQuiz);

    // ---------- PRODUCT COMPARISON ----------

    $("#compareProducts")?.addEventListener("click", () => {
        const first = $("#compareProductOne")?.value.trim();
        const second = $("#compareProductTwo")?.value.trim();

        const result = $("#comparisonResult");

        if (!result) return;

        result.replaceChildren();

        if (!first || !second) {
            result.textContent = "Please enter both product names.";
            return;
        }

        if (first.toLowerCase() === second.toLowerCase()) {
            result.textContent = "Please enter two different product names.";
            return;
        }

        const heading = document.createElement("h3");
        heading.textContent = "Products to Compare";

        const firstItem = document.createElement("p");
        firstItem.textContent = `Product One: ${first}`;

        const secondItem = document.createElement("p");
        secondItem.textContent = `Product Two: ${second}`;

        const note = document.createElement("p");
        note.textContent =
            "Compare verified price, specifications, usage instructions and suitability with the product information provided by the seller.";

        result.append(heading, firstItem, secondItem, note);
    });

    // ---------- MEMBERSHIP OPTIONS ----------

    const membershipBenefits = {
        basic: {
            title: "Basic Membership",
            description:
                "Explore the membership information and contact our team for current benefits and eligibility."
        },

        premium: {
            title: "Premium Membership",
            description:
                "Explore premium membership information and contact our team for current benefits, terms and eligibility."
        }
    };

    document.addEventListener("click", event => {
        const button = event.target.closest("[data-membership]");

        if (!button) return;

        const type = button.dataset.membership;
        const details = membershipBenefits[type];
        const result = $("#membershipResult");

        if (!details || !result) return;

        result.replaceChildren();

        const heading = document.createElement("h3");
        heading.textContent = details.title;

        const description = document.createElement("p");
        description.textContent = details.description;

        const enquiryButton = document.createElement("button");
        enquiryButton.type = "button";
        enquiryButton.className = "primary-btn";
        enquiryButton.textContent = "Ask About Membership";

        enquiryButton.addEventListener("click", () => {
            window.BAM?.openPopup("membershipPopup");
        });

        result.append(heading, description, enquiryButton);
    });

})();

/* =========================================
   PART 3: GALLERY, LANGUAGE, SERVICES & FORMS
========================================= */

(() => {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    // ---------- GALLERY LIGHTBOX ----------

    const lightbox = $("#galleryLightbox");
    const lightboxImage = $("#galleryLightboxImage");
    const lightboxClose = $("#galleryLightboxClose");

    document.addEventListener("click", event => {
        const imageButton = event.target.closest("[data-gallery-image]");

        if (!imageButton || !lightbox || !lightboxImage) return;

        lightboxImage.src = imageButton.dataset.galleryImage;
        lightbox.hidden = false;
        lightbox.classList.add("active");
        document.body.classList.add("lightbox-open");
    });

    function closeLightbox() {
        if (!lightbox) return;

        lightbox.classList.remove("active");
        lightbox.hidden = true;
        lightboxImage?.removeAttribute("src");
        document.body.classList.remove("lightbox-open");
    }

    lightboxClose?.addEventListener("click", closeLightbox);

    lightbox?.addEventListener("click", event => {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") closeLightbox();
    });

    // ---------- LANGUAGE SELECTOR ----------

    const translations = {
        en: {
            "WELCOME TO BHOSALE AGRO MART": "WELCOME TO BHOSALE AGRO MART",
            "Growing A Better": "Growing A Better",
            "Tomorrow.": "Tomorrow.",
            "Explore Our Solutions": "Explore Our Solutions",
            "Get In Touch": "Get In Touch",
            "Everything Agriculture, One Place.": "Everything Agriculture, One Place.",
            "Explore Our Products": "Explore Our Products",
            "Back to Home": "Back to Home"
        },

        hi: {
            "WELCOME TO BHOSALE AGRO MART": "भोसले एग्रो मार्ट में आपका स्वागत है",
            "Growing A Better": "बेहतर भविष्य की ओर",
            "Tomorrow.": "कल।",
            "Explore Our Solutions": "हमारे समाधान देखें",
            "Get In Touch": "संपर्क करें",
            "Everything Agriculture, One Place.": "कृषि से जुड़ी हर चीज़, एक ही जगह।",
            "Explore Our Products": "हमारे उत्पाद देखें",
            "Back to Home": "होम पर वापस जाएं"
        },

        mr: {
            "WELCOME TO BHOSALE AGRO MART": "भोसले ॲग्रो मार्टमध्ये आपले स्वागत आहे",
            "Growing A Better": "चांगल्या भविष्याकडे",
            "Tomorrow.": "उद्याकडे.",
            "Explore Our Solutions": "आमचे उपाय पहा",
            "Get In Touch": "संपर्क साधा",
            "Everything Agriculture, One Place.": "शेतीशी संबंधित सर्व काही, एकाच ठिकाणी.",
            "Explore Our Products": "आमची उत्पादने पहा",
            "Back to Home": "मुख्य पृष्ठावर परत जा"
        }
    };

    const languageSelect = $("#languageSelect");

    // Save original text once, so changing language doesn't overwrite it.
    const translatableElements = [];

    function prepareTranslations() {
        const selectors = [
            ".hero-eyebrow",
            ".hero-buttons .primary-btn",
            ".hero-buttons .secondary-btn",
            ".quick-navigation-section h2",
            ".panel-back-btn",
            "#productsPanel h2"
        ];

        selectors.forEach(selector => {
            document.querySelectorAll(selector).forEach(element => {
                if (!translatableElements.some(item => item.element === element)) {
                    translatableElements.push({
                        element,
                        original: element.textContent.trim()
                    });
                }
            });
        });
    }

    function changeLanguage(language) {
        const dictionary = translations[language];

        if (!dictionary) return;

        prepareTranslations();

        translatableElements.forEach(item => {
            const translated = dictionary[item.original];

            if (translated) {
                // Preserve nested icons by changing only text when possible.
                const textNode = [...item.element.childNodes]
                    .find(node => node.nodeType === Node.TEXT_NODE &&
                        node.textContent.trim());

                if (textNode) {
                    textNode.textContent = " " + translated + " ";
                } else if (item.element.children.length === 0) {
                    item.element.textContent = translated;
                }
            }
        });

        document.documentElement.lang = language;
    }

    languageSelect?.addEventListener("change", () => {
        changeLanguage(languageSelect.value);
    });

    // ---------- SERVICE FINDER ----------

    const serviceSearch = $("#serviceSearch");
    const serviceResults = $("#serviceSearchResults");

    const serviceItems = [
        {
            name: "Agriculture Solutions",
            description: "Explore modern farming solutions.",
            panel: "solutionsPanel"
        },
        {
            name: "Products",
            description: "Explore agricultural product categories.",
            panel: "productsPanel"
        },
        {
            name: "Agro Consultancy",
            description: "Explore agricultural guidance.",
            panel: "consultancyPanel"
        },
        {
            name: "Farmer Corner",
            description: "Explore farming resources and tools.",
            panel: "farmerPanel"
        },
        {
            name: "Franchise",
            description: "Explore partnership opportunities.",
            panel: "franchisePanel"
        },
        {
            name: "Services",
            description: "Explore available services.",
            panel: "serviceFinderPanel"
        },
        {
            name: "Membership",
            description: "Explore membership information.",
            panel: "membershipCalculatorPanel"
        },
        {
            name: "Gallery",
            description: "Explore farm photographs.",
            panel: "galleryPanel"
        }
    ];

    function renderServiceResults(searchText) {
        if (!serviceResults) return;

        serviceResults.replaceChildren();

        if (!searchText) {
            const hint = document.createElement("p");
            hint.textContent = "Type a product or service name to search.";
            serviceResults.append(hint);
            return;
        }

        const matches = serviceItems.filter(item =>
            item.name.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText)
        );

        if (!matches.length) {
            const empty = document.createElement("p");
            empty.textContent = "No matching services found.";
            serviceResults.append(empty);
            return;
        }

        matches.forEach(item => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "service-result-item";

            const title = document.createElement("strong");
            title.textContent = item.name;

            const description = document.createElement("span");
            description.textContent = item.description;

            button.append(title, description);

            button.addEventListener("click", () => {
                window.BAM?.openPanel(item.panel);
            });

            serviceResults.append(button);
        });
    }

    serviceSearch?.addEventListener("input", () => {
        renderServiceResults(serviceSearch.value.trim().toLowerCase());
    });

    // ---------- FORM HANDLING ----------

    function handleForm(formId, title) {
        const form = document.getElementById(formId);
        if (!form) return;

        form.addEventListener("submit", event => {
            event.preventDefault();
            if (!form.reportValidity()) return;
            if (window.BAMWhatsApp) {
                window.BAMWhatsApp.openForm(form, title);
            } else {
                const status = form.querySelector(".form-status");
                if (status) status.textContent = "WhatsApp enquiry helper unavailable. No information has been sent.";
            }
        });
    }

    handleForm("enquiryForm", "General website enquiry");
    handleForm("franchiseForm", "Franchise enquiry");
    handleForm("membershipForm", "Membership enquiry");

    // ---------- FOOTER YEAR ----------

    const currentYear = $("#currentYear");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

})();

/* =========================================
   PART 4: FINAL FEATURES & INITIALIZATION
========================================= */

(() => {
    "use strict";

    const $ = (selector, parent = document) =>
        parent.querySelector(selector);

    // ---------- AGRO ASSISTANT ----------

    const assistant = $("#agroAssistant");
    const assistantToggle = $("#assistantToggle");
    const assistantWindow = $("#assistantWindow");
    const assistantClose = $("#assistantClose");
    const assistantMessages = $("#assistantMessages");

    function setAssistantOpen(isOpen) {
        if (!assistantWindow || !assistantToggle) return;
        assistantWindow.hidden = !isOpen;
        assistantWindow.classList.toggle("active", isOpen);
        assistantToggle.setAttribute("aria-expanded", String(isOpen));
        assistantToggle.setAttribute(
            "aria-label",
            isOpen ? "Close Agro Assistant" : "Open Agro Assistant"
        );
        if (isOpen) assistantClose?.focus();
        else assistantToggle.focus();
    }

    function addAssistantMessage(message, isUser = false, action = null) {
        if (!assistantMessages) return;
        const bubble = document.createElement("div");
        bubble.className = isUser ? "assistant-user-message" : "assistant-message";
        const text = document.createElement("p");
        text.textContent = message;
        bubble.append(text);

        if (action) {
            const actionButton = document.createElement("button");
            actionButton.type = "button";
            actionButton.className = "assistant-action";
            actionButton.textContent = action.label;
            actionButton.addEventListener("click", () => {
                setAssistantOpen(false);
                if (action.type === "panel") window.BAM?.openPanel(action.target);
                if (action.type === "popup") window.BAM?.openPopup(action.target);
                if (action.type === "page") window.location.href = action.target;
            });
            bubble.append(actionButton);
        }

        assistantMessages.append(bubble);
        assistantMessages.scrollTop = assistantMessages.scrollHeight;
    }

    const assistantTopics = {
        products: {
            prompt: "Products",
            reply: "Explore agricultural product categories and product information.",
            action: { label: "Explore products", type: "panel", target: "productsPanel" }
        },
        services: {
            prompt: "Services",
            reply: "Find the services and practical support offered by Bhosale Agro Mart.",
            action: { label: "Explore services", type: "page", target: "pages/services.html" }
        },
        consultancy: {
            prompt: "Consultancy",
            reply: "Need guidance for your farm? Explore our agro consultancy information.",
            action: { label: "Explore consultancy", type: "panel", target: "consultancyPanel" }
        },
        contact: {
            prompt: "Contact",
            reply: "Send an enquiry to the Bhosale Agro Mart team. Your details will open as a WhatsApp draft for you to review and send.",
            action: { label: "Make an enquiry", type: "popup", target: "enquiryPopup" }
        }
    };

    assistantToggle?.addEventListener("click", () => {
        setAssistantOpen(assistantWindow?.hidden ?? true);
    });
    assistantClose?.addEventListener("click", () => setAssistantOpen(false));

    assistant?.addEventListener("click", event => {
        const question = event.target.closest("[data-assistant-question]");
        if (!question) return;
        const topic = assistantTopics[question.dataset.assistantQuestion];
        if (!topic) return;
        addAssistantMessage(topic.prompt, true);
        addAssistantMessage(topic.reply, false, topic.action);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && assistantWindow && !assistantWindow.hidden) {
            setAssistantOpen(false);
        }
    });

    // Keep the empty notification centre out of the interface until real updates exist.

    // ---------- NOTIFICATION BELL DISABLED ----------

    [
        ".notification-center",
        "#notificationToggle",
        "#notificationDropdown"
    ].forEach(selector => {
        const element = $(selector);

        if (element) {
            element.hidden = true;
            element.style.display = "none";
        }
    });

    // ---------- ANNOUNCEMENT CLOSE ----------

    $("#announcementClose")?.addEventListener("click", () => {
        const bar = $("#announcementBar");

        if (bar) {
            bar.hidden = true;
        }
    });

    // ---------- BACK TO TOP ----------

    const backToHome = $("#backToHome");

    backToHome?.addEventListener("click", () => {
        $("#heroSection")?.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    // ---------- SCROLL HEADER EFFECT ----------

    const header = $("#siteHeader");

    function updateHeader() {
        if (!header) return;

        header.classList.toggle(
            "scrolled",
            window.scrollY > 50
        );
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();

    // ---------- STATISTICS COUNTERS ----------

    const counters = document.querySelectorAll("[data-counter]");

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const element = entry.target;
            const target = Number(element.dataset.counter);

            if (!Number.isFinite(target) || target <= 0) {
                element.textContent = "0";
                counterObserver.unobserve(element);
                return;
            }

            const duration = 1400;
            const startTime = performance.now();

            function animateCounter(now) {
                const progress = Math.min(
                    (now - startTime) / duration,
                    1
                );

                element.textContent = Math.floor(
                    target * progress
                ).toLocaleString("en-IN");

                if (progress < 1) {
                    requestAnimationFrame(animateCounter);
                }
            }

            requestAnimationFrame(animateCounter);
            counterObserver.unobserve(element);
        });
    }, {
        threshold: 0.4
    });

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });

    // ---------- EVENT COUNTDOWN ----------

    /*
      Add the actual event date in this format:
      const eventDate = new Date("2027-01-15T10:00:00");
    */

    const eventDate = null;

    const countdown = $("#eventCountdown");

    if (eventDate && countdown) {
        const countdownTimer = setInterval(() => {
            const difference = eventDate.getTime() - Date.now();

            if (difference <= 0) {
                clearInterval(countdownTimer);
                countdown.hidden = true;
                return;
            }

            const days = Math.floor(
                difference / (1000 * 60 * 60 * 24)
            );

            const hours = Math.floor(
                (difference / (1000 * 60 * 60)) % 24
            );

            const minutes = Math.floor(
                (difference / (1000 * 60)) % 60
            );

            const seconds = Math.floor(
                (difference / 1000) % 60
            );

            $("#countdownDays").textContent =
                String(days).padStart(2, "0");

            $("#countdownHours").textContent =
                String(hours).padStart(2, "0");

            $("#countdownMinutes").textContent =
                String(minutes).padStart(2, "0");

            $("#countdownSeconds").textContent =
                String(seconds).padStart(2, "0");

            countdown.hidden = false;
        }, 1000);
    }

    $("#countdownClose")?.addEventListener("click", () => {
        if (countdown) countdown.hidden = true;
    });

    // ---------- VOICE NAVIGATION ----------

    const voiceButton = $("#voiceNavigation");

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        if (voiceButton) {
            voiceButton.title =
                "Voice navigation is not supported by this browser";
        }
    } else {
        const recognition = new SpeechRecognition();

        recognition.lang = "en-IN";
        recognition.continuous = false;
        recognition.interimResults = false;

        voiceButton?.addEventListener("click", () => {
            try {
                recognition.start();

                voiceButton.classList.add("listening");
            } catch (error) {
                console.warn("Voice recognition:", error);
            }
        });

        recognition.onresult = event => {
            const command = event.results[0][0].transcript
                .toLowerCase()
                .trim();

            console.log("Voice command:", command);

            const commands = [
                {
                    words: ["home", "homepage"],
                    action: () => {
                        $("#heroSection")?.scrollIntoView({
                            behavior: "smooth"
                        });
                    }
                },
                {
                    words: ["products", "product"],
                    action: () => window.BAM?.openPanel("productsPanel")
                },
                {
                    words: ["services", "service"],
                    action: () => window.BAM?.openPanel("serviceFinderPanel")
                },
                {
                    words: ["solutions", "agriculture"],
                    action: () => window.BAM?.openPanel("solutionsPanel")
                },
                {
                    words: ["farmer", "farming"],
                    action: () => window.BAM?.openPanel("farmerPanel")
                },
                {
                    words: ["consultancy", "consultation"],
                    action: () => window.BAM?.openPanel("consultancyPanel")
                },
                {
                    words: ["contact", "enquiry"],
                    action: () => window.BAM?.openPopup("enquiryPopup")
                },
                {
                    words: ["gallery", "photos"],
                    action: () => window.BAM?.openPanel("galleryPanel")
                }
            ];

            const matched = commands.find(item =>
                item.words.some(word => command.includes(word))
            );

            if (matched) {
                matched.action();
            } else {
                alert("Sorry, command not recognised. Please try again.");
            }
        };

        recognition.onend = () => {
            voiceButton?.classList.remove("listening");
        };

        recognition.onerror = error => {
            voiceButton?.classList.remove("listening");
            console.warn("Voice navigation error:", error.error);
        };
    }

    // ---------- PAGE LOADER ----------

    function hidePageLoader() {
        const loader = $("#pageLoader");

        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
            loader.style.pointerEvents = "none";

            setTimeout(() => {
                loader.style.display = "none";
            }, 400);
        }

        document.body.classList.remove("loading");
    }

    if (document.readyState === "complete") {
        hidePageLoader();
    } else {
        window.addEventListener("load", hidePageLoader, {
            once: true
        });
    }

    // ---------- INITIAL PAGE STATE ----------

    // Keep all content panels closed initially.
    document.querySelectorAll(
        ".content-panel, .standalone-panel"
    ).forEach(panel => {
        panel.hidden = true;
        panel.classList.remove("active");
    });

    // Keep all popups closed initially.
    document.querySelectorAll(".site-popup").forEach(popup => {
        popup.hidden = true;
        popup.classList.remove("active");
    });

    const popupOverlay = $("#popupOverlay");

    if (popupOverlay) {
        popupOverlay.hidden = true;
        popupOverlay.classList.remove("active");
    }

    // Keep gallery lightbox closed.
    const lightbox = $("#galleryLightbox");

    if (lightbox) {
        lightbox.hidden = true;
        lightbox.classList.remove("active");
    }

    // Set footer year.
    const year = $("#currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    console.log("Bhosale Agro Mart JavaScript initialized successfully.");

})();

/* WHY CHOOSE US POPUP SYSTEM */

(() => {
    const modal = document.getElementById("whyModal");

    if (!modal) return;

    const title = document.getElementById("whyModalTitle");
    const icon = document.getElementById("whyModalIcon");
    const description = document.getElementById("whyModalDescription");
    const points = document.getElementById("whyModalPoints");

    const information = {
        quality: {
            icon: "🌿",
            title: "Quality Products",
            description:
                "At Bhosale Agro Mart, we believe that choosing suitable agricultural products is an important part of farming. Our focus is on helping customers explore product options with clear and useful information.",
            points: [
                "Explore agricultural product categories.",
                "Understand product features and uses.",
                "Choose products according to your farming needs.",
                "Get information before making a purchase."
            ]
        },

        farmer: {
            icon: "🤝",
            title: "Farmer First",
            description:
                "Farmers are at the heart of agriculture. Our aim is to make agricultural information and product choices easier to understand, so farmers can make informed decisions.",
            points: [
                "Farmer-focused information and assistance.",
                "Understand different agricultural needs.",
                "Explore relevant products and services.",
                "A welcoming approach to farmer enquiries."
            ]
        },

        guidance: {
            icon: "💡",
            title: "Smart Guidance",
            description:
                "Every farm has different needs. We aim to make useful agricultural information easier to explore, helping customers understand available options and make informed choices.",
            points: [
                "Explore helpful farming information.",
                "Learn about crop-related topics.",
                "Understand available agricultural solutions.",
                "Make informed decisions for your farm."
            ]
        },

        support: {
            icon: "🎧",
            title: "Customer Support",
            description:
                "We value every customer enquiry. Our goal is to make it easier for customers to ask questions, explore products and understand the services available at Bhosale Agro Mart.",
            points: [
                "Ask questions about products.",
                "Enquire about available services.",
                "Get assistance with your requirements.",
                "Connect with Bhosale Agro Mart."
            ]
        }
    };

    function openWhyPopup(key) {
        const item = information[key];

        if (!item) return;

        icon.textContent = item.icon;
        title.textContent = item.title;
        description.textContent = item.description;

        points.replaceChildren();

        item.points.forEach(point => {
            const row = document.createElement("div");
            row.className = "why-modal-point";

            const tick = document.createElement("span");
            tick.textContent = "✦";

            const text = document.createElement("span");
            text.textContent = point;

            row.append(tick, text);
            points.appendChild(row);
        });

        modal.hidden = false;
        document.body.style.overflow = "hidden";

        modal.querySelector(".why-modal-close")?.focus();
    }

    function closeWhyPopup() {
        modal.hidden = true;
        document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-why]").forEach(card => {
        card.addEventListener("click", () => {
            openWhyPopup(card.dataset.why);
        });
    });

    modal.querySelectorAll("[data-why-close]").forEach(button => {
        button.addEventListener("click", closeWhyPopup);
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !modal.hidden) {
            closeWhyPopup();
        }
    });
})();
