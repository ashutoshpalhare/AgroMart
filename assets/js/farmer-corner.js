/* =====================================================
   BHOSALE AGRO MART — FARMER CORNER
   PREMIUM INTERACTIVE EXPERIENCE
   PART 1 — CONTENT DATA
===================================================== */

const FarmerCorner = (() => {

  const phoneNumber = "917720912812";

  const tipData = {
    "crop-selection": {
      title: "Smart Crop Selection",
      eyebrow: "FARMING TIP 01",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=90",
      description: "Choose crops according to your soil, climate, water availability and local market demand.",
      sections: [
        {
          title: "Understand Your Soil",
          text: "Check soil type, fertility, drainage and pH before selecting a crop. Soil testing helps you understand which nutrients your field may need."
        },
        {
          title: "Consider Local Conditions",
          text: "Select crops according to your area's rainfall, temperature, growing season and irrigation facilities."
        },
        {
          title: "Plan Your Market",
          text: "Study local demand, expected prices, input costs and storage facilities before finalising your crop."
        }
      ],
      note: "A suitable crop choice begins with understanding your own field."
    },

    "water-management": {
      title: "Efficient Water Management",
      eyebrow: "FARMING TIP 02",
      image: "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=1400&q=90",
      description: "Use available water carefully and maintain the right moisture level for healthy crop growth.",
      sections: [
        {
          title: "Irrigate at the Right Time",
          text: "Observe soil moisture and crop growth stage before irrigation. Avoid unnecessary watering."
        },
        {
          title: "Explore Drip Irrigation",
          text: "Drip systems can deliver water close to plant roots and help reduce water wastage when properly designed and maintained."
        },
        {
          title: "Maintain Your Irrigation System",
          text: "Regularly inspect pipes, filters, emitters and water flow to identify blockages or leakage."
        }
      ],
      note: "Efficient irrigation supports healthy crops and responsible water use."
    },

    "soil-health": {
      title: "Build Healthy Soil",
      eyebrow: "FARMING TIP 03",
      image: "https://www.urbanagrosociety.com/images/hands_in_soil_hd.png",
      description: "Healthy soil provides the foundation for strong roots, better nutrient availability and sustainable farming.",
      sections: [
        {
          title: "Test Your Soil",
          text: "A soil test helps identify nutrient levels and other soil characteristics. Use the results to plan nutrient management."
        },
        {
          title: "Add Organic Matter",
          text: "Well-decomposed farmyard manure and compost can improve soil structure and organic matter."
        },
        {
          title: "Practise Crop Rotation",
          text: "Rotate crops where suitable to support soil health and help manage certain crop-specific pest and disease cycles."
        }
      ],
      note: "Take care of your soil today for productive fields tomorrow."
    },

    "natural-farming": {
      title: "Natural & Sustainable Farming",
      eyebrow: "FARMING TIP 04",
      image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=90",
      description: "Adopt suitable sustainable practices that support soil health and responsible resource management.",
      sections: [
        {
          title: "Use Organic Inputs Carefully",
          text: "Use properly prepared compost and organic manures according to crop needs and soil conditions."
        },
        {
          title: "Reduce Soil Disturbance",
          text: "Where suitable, reduced tillage and crop residue management can help protect soil structure."
        },
        {
          title: "Encourage Biodiversity",
          text: "Suitable flowering borders and habitat management can support beneficial insects in and around fields."
        }
      ],
      note: "Choose sustainable practices that suit your farm and local conditions."
    },

    "crop-monitoring": {
      title: "Regular Crop Monitoring",
      eyebrow: "FARMING TIP 05",
      image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1400&q=90",
      description: "Regular field observation helps identify crop stress, nutrient problems, pests and diseases early.",
      sections: [
        {
          title: "Inspect Your Field",
          text: "Walk through different parts of the field and observe leaves, stems, roots and crop growth."
        },
        {
          title: "Identify Problems Early",
          text: "Look for unusual spots, wilting, holes, discolouration and uneven growth. Record where the symptoms appear."
        },
        {
          title: "Take Informed Action",
          text: "Confirm the cause before applying any treatment. Seek local agricultural guidance when identification is uncertain."
        }
      ],
      note: "Early observation helps you make timely and informed decisions."
    },

    "farm-planning": {
      title: "Plan Your Farm Successfully",
      eyebrow: "FARMING TIP 06",
      image: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=1400&q=90",
      description: "A practical farm plan helps organise resources, expenses, crop activities and harvest preparation.",
      sections: [
        {
          title: "Prepare a Crop Calendar",
          text: "Plan land preparation, sowing, irrigation, nutrient management, crop monitoring and harvesting activities."
        },
        {
          title: "Manage Your Expenses",
          text: "Estimate seed, fertiliser, labour, irrigation, machinery and transport costs before starting the season."
        },
        {
          title: "Prepare for Harvest",
          text: "Plan labour, equipment, storage, transport and potential market options ahead of harvest time."
        }
      ],
      note: "Good planning helps make farm operations more organised."
    }
  };

  /* PART 1 CONTINUES IN PART 2 */

  return {
    phoneNumber,
    tipData
  };

})();

/* =====================================================
   PART 2 — PREMIUM INTERACTIVE DETAIL EXPERIENCE
===================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) window.setTimeout(() => preloader.classList.add("hide"), 180);

  const overlay = document.getElementById("farmerDetailOverlay");
  const panel = document.getElementById("farmerDetailPanel");
  const content = document.getElementById("farmerDetailContent");
  const backButton = document.getElementById("farmerDetailBack");
  const closeButton = document.getElementById("farmerDetailClose");

  if (!overlay || !panel || !content) {
    console.error("Farmer Corner: Detail interface elements missing.");
    return;
  }

  const phone = FarmerCorner.phoneNumber;
  const tips = FarmerCorner.tipData;

  let historyStack = [];
  let currentView = null;
  let previousBodyOverflow = "";
  let previousFocus = null;

  /* ---------- COMMON HELPERS ---------- */

  const escapeHTML = (value = "") =>
    String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  function openExperience(view) {
    if (!overlay.classList.contains("is-active")) {
      previousFocus = document.activeElement;
      previousBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      overlay.classList.add("is-active");
      overlay.setAttribute("aria-hidden", "false");
    }

    historyStack.push(currentView);
    renderView(view);

    setTimeout(() => panel.focus(), 100);
  }

  function renderView(view) {
    currentView = view;

    content.scrollTop = 0;
    panel.scrollTop = 0;

    if (view.type === "tips") renderTips();
    if (view.type === "detail") renderDetail(view.key);
    if (view.type === "season") renderSeason(view.key);
    if (view.type === "crop") renderCrop(view.season, view.crop);
    if (view.type === "products") renderProducts();
  }

  function closeExperience() {
    overlay.classList.remove("is-active");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    historyStack = [];
    currentView = null;
    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus({ preventScroll: true });
    }
    previousFocus = null;
  }

  function goBack() {
    if (!historyStack.length || !historyStack[historyStack.length - 1]) {
      closeExperience();
      return;
    }

    const previous = historyStack.pop();
    renderView(previous);
  }

  function detailHeading(title, eyebrow, description) {
    return `
      <div class="fc-detail-heading">
        <span class="fc-detail-eyebrow">${escapeHTML(eyebrow)}</span>
        <h2 id="farmerDetailTitle">${escapeHTML(title)}</h2>
        <p class="fc-detail-description">${escapeHTML(description)}</p>
      </div>
    `;
  }

  function renderDetail(key) {
    const item = tips[key] || careData[key];

    if (!item) {
      content.innerHTML = `
        <div class="fc-detail-heading">
          <h2 id="farmerDetailTitle">Information unavailable</h2>
          <p>Please go back and select another topic.</p>
        </div>`;
      return;
    }

    const sections = (item.sections || []).map(section => `
      <section class="fc-detail-section">
        <h3>${escapeHTML(section.title)}</h3>
        <p>${escapeHTML(section.text)}</p>
      </section>
    `).join("");

    content.innerHTML = `
      ${detailHeading(item.title, item.eyebrow, item.description)}

      <img class="fc-detail-hero-image"
        src="${escapeHTML(item.image)}"
        alt="${escapeHTML(item.title)}"
        loading="eager">

      ${sections}

      ${item.note ? `
        <div class="fc-detail-note">
          <strong>🌱 Farmer's Note</strong>
          <p>${escapeHTML(item.note)}</p>
        </div>` : ""}

      <a class="fc-detail-action" href="https://wa.me/${phone}?text=${encodeURIComponent("Hello Bhosale Agro Mart, I need guidance about ")}${encodeURIComponent(item.title)}." target="_blank" rel="noopener noreferrer">
         Get Expert Guidance →
      </a>
    `;
  }

  /* ---------- SIX FARMING TIPS ---------- */

  function renderTips() {
    const tipIcons = {
      "crop-selection": "🌾",
      "water-management": "💧",
      "soil-health": "🌱",
      "natural-farming": "🍃",
      "crop-monitoring": "🔍",
      "farm-planning": "📋"
    };

    content.innerHTML = `
      ${detailHeading(
        "Explore Farming Tips",
        "BHOSALE FARMER KNOWLEDGE",
        "Choose a topic to explore practical farming guidance."
      )}

      <div class="fc-crop-grid">
        ${Object.entries(tips).map(([key, item]) => `
          <button class="fc-crop-option"
                  type="button"
                  data-tip-choice="${escapeHTML(key)}">
            <span class="fc-crop-option-icon">${tipIcons[key]}</span>
            <span class="fc-crop-option-text">
              <strong>${escapeHTML(item.title)}</strong>
              <small>${escapeHTML(item.eyebrow)}</small>
            </span>
            <span class="fc-crop-option-arrow">→</span>
          </button>
        `).join("")}
      </div>
    `;
  }

  /* ---------- CROP CARE DATA ---------- */

  const careData = {
    "field-preparation": {
      title: "Prepare Your Field",
      eyebrow: "CROP CARE 01",
      image: "https://images.unsplash.com/photo-1523741543316-beb7fc7023d8?auto=format&fit=crop&w=1400&q=90",
      description: "Good field preparation creates suitable conditions for seed germination and healthy crop establishment.",
      sections: [
        {
          title: "Clear and Inspect the Field",
          text: "Remove unwanted weeds and inspect the field for drainage problems, hard soil layers and previous crop residues."
        },
        {
          title: "Understand Soil Conditions",
          text: "Use a soil test to understand soil fertility and pH. Plan amendments according to the test results and crop requirements."
        },
        {
          title: "Prepare a Suitable Seedbed",
          text: "Choose appropriate tillage and levelling practices according to soil moisture, crop and field conditions."
        },
        {
          title: "Plan Sowing",
          text: "Use quality seed, suitable sowing depth and recommended spacing for the selected crop."
        }
      ],
      note: "Field preparation should be based on soil condition and the crop you intend to grow."
    },

    "crop-growth-products": {
      title: "Crop Growth & Nutrition Products",
      eyebrow: "CROP CARE 02",
      image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1400&q=90",
      description: "Balanced crop nutrition supports healthy plant development. Select inputs according to crop stage and soil requirements.",
      sections: [
        {
          title: "Organic Manure & Compost",
          text: "Well-decomposed organic matter can improve soil structure and contribute nutrients to the soil."
        },
        {
          title: "Biofertilizers",
          text: "Suitable biofertilizers may support nutrient availability through beneficial microorganisms. Select crop-appropriate products."
        },
        {
          title: "Water-Soluble Fertilizers",
          text: "These products can be useful in suitable fertigation and foliar nutrition programmes. Follow the product label and crop recommendations."
        },
        {
          title: "Micronutrients",
          text: "Micronutrient application should be based on identified deficiency, soil or plant analysis and expert recommendations."
        },
        {
          title: "Balanced Nutrition",
          text: "Avoid excessive or unnecessary fertiliser application. Consider soil testing and the crop's growth stage."
        }
      ],
      note: "Ask our team about suitable product categories for your crop and farming conditions."
    },

    "crop-protection": {
      title: "Crop Protection Solutions",
      eyebrow: "CROP CARE 03",
      image: "https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=1400&q=90",
      description: "Protect crops through regular monitoring, correct identification and responsible pest and disease management.",
      sections: [
        {
          title: "Inspect Your Crop Regularly",
          text: "Check leaves, stems, flowers and fruits for unusual symptoms, insect activity and disease signs."
        },
        {
          title: "Identify Before Treatment",
          text: "Different pests and diseases can cause similar symptoms. Confirm the problem before choosing a control method."
        },
        {
          title: "Integrated Pest Management",
          text: "Combine field monitoring, cultural practices, mechanical methods and suitable biological or chemical controls where appropriate."
        },
        {
          title: "Use Products Responsibly",
          text: "Use only locally approved products. Follow the label, recommended protective equipment, application instructions and pre-harvest interval."
        }
      ],
      note: "Never select a pesticide or its dose without confirming the crop problem and following its approved label."
    },

    "harvest-planning": {
      title: "Harvest & Post-Harvest Management",
      eyebrow: "CROP CARE 04",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=90",
      description: "Timely harvesting and proper post-harvest handling help maintain crop quality and reduce avoidable losses.",
      sections: [
        {
          title: "Harvest at the Right Stage",
          text: "Observe crop maturity indicators and follow crop-specific harvesting recommendations."
        },
        {
          title: "Handle Produce Carefully",
          text: "Use clean equipment and suitable containers. Avoid unnecessary bruising and physical damage."
        },
        {
          title: "Dry and Store Properly",
          text: "For crops that require drying, achieve the recommended moisture level before storage. Keep storage areas clean, dry and protected from pests."
        },
        {
          title: "Plan Transport and Marketing",
          text: "Arrange labour, packaging, transport and market connections before harvest to reduce delays."
        }
      ],
      note: "Good post-harvest handling protects quality after months of hard work."
    }
  };

  /* ---------- PRODUCTS SCREEN ---------- */

  function renderProducts() {
    const products = [
      {
        icon: "🌱",
        title: "Organic Manure",
        text: "Supports soil organic matter and soil structure."
      },
      {
        icon: "🦠",
        title: "Biofertilizers",
        text: "Useful microorganisms for suitable nutrient-management programmes."
      },
      {
        icon: "💧",
        title: "Water-Soluble Fertilizers",
        text: "Nutrient products for suitable fertigation and foliar applications."
      },
      {
        icon: "🌿",
        title: "Micronutrients",
        text: "Crop nutrition support when a deficiency is identified."
      },
      {
        icon: "🌾",
        title: "Crop-Specific Nutrition",
        text: "Nutrition planning according to crop and growth stage."
      },
      {
        icon: "🧪",
        title: "Soil Improvement Inputs",
        text: "Selected according to soil test results and field conditions."
      }
    ];

    content.innerHTML = `
      ${detailHeading(
        "Explore Our Product Categories",
        "CROP GROWTH & NUTRITION",
        "Explore common agricultural input categories. Product suitability depends on your crop and field conditions."
      )}

      <div class="fc-product-grid">
        ${products.map(product => `
          <article class="fc-product-card">
            <span>${product.icon}</span>
            <h3>${escapeHTML(product.title)}</h3>
            <p>${escapeHTML(product.text)}</p>
          </article>
        `).join("")}
      </div>

      <a class="fc-detail-action" href="https://wa.me/${phone}?text=${encodeURIComponent("Hello Bhosale Agro Mart, I would like to know more about your agricultural product categories.")}" target="_blank" rel="noopener noreferrer">
         Ask About Products →
      </a>
    `;
  }

  /* ---------- SEASONAL CROP DATA ---------- */

  const seasons = {
    kharif: {
      title: "Kharif Season",
      eyebrow: "MONSOON CROPS",
      description: "Explore common crops grown during the monsoon season. Actual sowing time depends on rainfall and local conditions.",
      crops: {
        rice: {
          title: "Rice",
          image: "https://images.unsplash.com/photo-1761549850398-cd850cb5eb71?auto=format&fit=crop&fm=jpg&q=85&w=1400",
          description: "Rice is commonly grown in fields with suitable water availability and warm growing conditions.",
          points: [
            "Select a suitable variety for your region.",
            "Prepare a level field and manage water carefully.",
            "Monitor weeds, pests and crop nutrition regularly.",
            "Harvest when the crop reaches recommended maturity."
          ]
        },
        maize: {
          title: "Maize",
          image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=1400&q=90",
          description: "Maize is an important cereal crop used for food, feed and various agricultural purposes.",
          points: [
            "Choose quality seed suitable for the season.",
            "Ensure proper drainage and suitable spacing.",
            "Manage nutrients according to soil test results.",
            "Monitor fall armyworm and other crop problems."
          ]
        },
        cotton: {
          title: "Cotton",
          image: "https://images.unsplash.com/photo-1770122979933-46728293e389?auto=format&fit=crop&fm=jpg&q=85&w=1400",
          description: "Cotton is a major fibre crop that requires careful nutrient, moisture and pest management.",
          points: [
            "Select a locally suitable and approved variety.",
            "Maintain appropriate plant spacing.",
            "Monitor sucking pests and bollworm activity.",
            "Pick mature kapas carefully and keep it clean."
          ]
        },
        soybean: {
          title: "Soybean",
          image: "https://d782b1f8f9.clvaw-cdnwnd.com/2080305ec940e4b0a616b853c0553bff/200001239-00ae600ae8/S%C3%B3ja_2.jpg?ph=d782b1f8f9",
          description: "Soybean is a pulse and oilseed crop commonly grown during the rainy season in suitable regions.",
          points: [
            "Use quality seed and suitable seed treatment guidance.",
            "Avoid waterlogging through proper drainage.",
            "Monitor weeds during early crop growth.",
            "Inspect regularly for insect pests and diseases."
          ]
        }
      }
    },

    rabi: {
      title: "Rabi Season",
      eyebrow: "WINTER CROPS",
      description: "Explore common winter-season crops. Sowing schedules vary by region, variety and temperature.",
      crops: {
        wheat: {
          title: "Wheat",
          image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1400&q=90",
          description: "Wheat is an important cereal crop grown in cooler conditions with suitable irrigation and soil management.",
          points: [
            "Choose a recommended variety for your area.",
            "Prepare a suitable seedbed before sowing.",
            "Plan irrigation according to crop growth stages.",
            "Monitor weeds, rust and other crop diseases."
          ]
        },
        chickpea: {
          title: "Chickpea",
          image: "https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=1400&q=90",
          description: "Chickpea is a valuable pulse crop that can be grown under suitable cool-season conditions.",
          points: [
            "Use healthy seed of a suitable variety.",
            "Avoid excessive irrigation and waterlogging.",
            "Monitor pod borer and other field problems.",
            "Harvest when pods and plants reach maturity."
          ]
        },
        mustard: {
          title: "Mustard",
          image: "https://commons.wikimedia.org/wiki/Special:FilePath/Black-mustard-seeds.jpg",
          description: "Mustard is an oilseed crop grown in suitable winter-season environments.",
          points: [
            "Select a suitable variety for local conditions.",
            "Maintain recommended spacing and plant population.",
            "Monitor aphids and disease symptoms.",
            "Harvest when pods reach the recommended maturity stage."
          ]
        }
      }
    },

    zaid: {
      title: "Zaid Season",
      eyebrow: "SUMMER CROPS",
      description: "Explore common summer crops. Availability of irrigation and suitable temperature are important.",
      crops: {
        watermelon: {
          title: "Watermelon",
          image: "https://images.unsplash.com/photo-1563114773-84221bd62daa?auto=format&fit=crop&w=1400&q=90",
          description: "Watermelon is a warm-season fruit crop that requires suitable soil, sunlight and irrigation management.",
          points: [
            "Choose a variety suited to local conditions.",
            "Prepare well-drained planting beds.",
            "Maintain regular moisture without waterlogging.",
            "Harvest according to fruit maturity indicators."
          ]
        },
        cucumber: {
          title: "Cucumber",
          image: "https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&w=1400&q=90",
          description: "Cucumber is a warm-season vegetable crop that can be grown with suitable irrigation and crop care.",
          points: [
            "Use quality seed of a suitable variety.",
            "Provide support or suitable spacing where needed.",
            "Monitor pests and diseases regularly.",
            "Harvest fruits at the desired market stage."
          ]
        },
        muskmelon: {
          title: "Muskmelon",
          image: "https://images.unsplash.com/photo-1622597467836-f3285f2131b8?auto=format&fit=crop&w=1400&q=90",
          description: "Muskmelon is a warm-season fruit crop that needs suitable soil drainage and careful water management.",
          points: [
            "Select a locally suitable variety.",
            "Ensure good drainage and proper planting space.",
            "Manage irrigation according to crop stage.",
            "Check fruit maturity before harvesting."
          ]
        }
      }
    }
  };

  /* ---------- SEASON CROP LIST ---------- */

  function renderSeason(key) {
    const season = seasons[key];
    if (!season) return;

    content.innerHTML = `
      ${detailHeading(
        season.title,
        season.eyebrow,
        season.description
      )}

      <div class="fc-crop-intro">
        <strong>Choose a crop to explore</strong>
        <p>Each crop opens its own photograph and farming guide.</p>
      </div>

      <div class="fc-crop-grid">
        ${Object.entries(season.crops).map(([cropKey, crop]) => `
          <button class="fc-crop-option"
                  type="button"
                  data-crop-choice="${escapeHTML(cropKey)}"
                  data-season-choice="${escapeHTML(key)}">
            <span class="fc-crop-option-icon">🌾</span>
            <span class="fc-crop-option-text">
              <strong>${escapeHTML(crop.title)}</strong>
              <small>${escapeHTML(season.title)}</small>
            </span>
            <span class="fc-crop-option-arrow">→</span>
          </button>
        `).join("")}
      </div>
    `;
  }

/* ---------- INDIVIDUAL CROP DETAIL ---------- */

  function renderCrop(seasonKey, cropKey) {
    const crop = seasons[seasonKey]?.crops[cropKey];
    if (!crop) return;

    content.innerHTML = `
      ${detailHeading(
        crop.title,
        seasons[seasonKey].title.toUpperCase(),
        crop.description
      )}

      <img class="fc-detail-hero-image"
           src="${escapeHTML(crop.image)}"
           alt="${escapeHTML(crop.title)} farming"
           loading="eager">

      <section class="fc-detail-section">
        <h3>Important Farming Practices</h3>
        <ul class="fc-detail-list">
          ${crop.points.map(point => `
            <li class="fc-detail-list-item">${escapeHTML(point)}</li>
          `).join("")}
        </ul>
      </section>

      <div class="fc-detail-note">
        <strong>🌱 Farmer's Reminder</strong>
        <p>Follow locally recommended crop practices and seek expert advice for your field conditions.</p>
      </div>

      <a class="fc-detail-action" href="https://wa.me/${phone}?text=${encodeURIComponent("Hello Bhosale Agro Mart, I need farming guidance for ")}${encodeURIComponent(crop.title)}." target="_blank" rel="noopener noreferrer">
         Get ${escapeHTML(crop.title)} Guidance →
      </a>
    `;
  }
/* ---------- CLICK EVENTS ---------- */

  document.addEventListener("click", event => {

    const tipsButton = event.target.closest("[data-open-tips]");
    if (tipsButton) {
      openExperience({ type: "tips" });
      return;
    }

    const detailButton = event.target.closest("[data-open-detail]");
    if (detailButton) {
      const key = detailButton.dataset.openDetail;

      if (key === "crop-growth-products") {
        openExperience({ type: "detail", key });
      } else {
        openExperience({ type: "detail", key });
      }
      return;
    }

    const seasonButton = event.target.closest("[data-open-season]");
    if (seasonButton) {
      openExperience({
        type: "season",
        key: seasonButton.dataset.openSeason
      });
      return;
    }

    const tipChoice = event.target.closest("[data-tip-choice]");
    if (tipChoice) {
      openExperience({
        type: "detail",
        key: tipChoice.dataset.tipChoice
      });
      return;
    }

    const cropChoice = event.target.closest("[data-crop-choice]");
    if (cropChoice) {
      openExperience({
        type: "crop",
        season: cropChoice.dataset.seasonChoice,
        crop: cropChoice.dataset.cropChoice
      });
      return;
    }

  });
  /* ---------- BACK / CLOSE CONTROLS ---------- */

  backButton?.addEventListener("click", goBack);
  closeButton?.addEventListener("click", closeExperience);

  overlay.addEventListener("click", event => {
    if (event.target === overlay) closeExperience();
  });

  document.addEventListener("keydown", event => {
    if (!overlay.classList.contains("is-active")) return;
    if (event.key === "Escape") {
      closeExperience();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...panel.querySelectorAll(
      'a[href]:not([aria-disabled="true"]),button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
    )].filter(element => element.getClientRects().length > 0);
    if (!focusable.length) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  /* ---------- PRODUCTS SHORTCUT ---------- */

  document.addEventListener("click", event => {
    const productShortcut = event.target.closest(
      '[data-open-products]'
    );

    if (productShortcut) {
      openExperience({ type: "products" });
    }
  });

  console.log("Bhosale Agro Mart Farmer Corner loaded successfully.");

});
