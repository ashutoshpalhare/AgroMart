/* Bhosale Agro Mart — static WhatsApp enquiry bridge.
   No backend or package dependencies. Form data is placed in a WhatsApp draft;
   the visitor reviews the message and presses Send in WhatsApp. */
(function (window, document) {
  "use strict";

  var PHONE = "917720912812";

  function ready(callback) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", callback);
    } else {
      callback();
    }
  }

  function clean(value) {
    return String(value == null ? "" : value).replace(/\\s+/g, " ").trim();
  }

  function createMessage(subject, details) {
    var lines = ["Namaste Bhosale Agro Mart,", "", "I would like to enquire about: " + clean(subject) + "."];
    (details || []).forEach(function (item) {
      if (item && item.value) lines.push(clean(item.label) + ": " + clean(item.value));
    });
    lines.push("", "Please contact me regarding this enquiry.");
    return lines.join("\n");
  }

  function createUrl(message) {
    return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message);
  }

  function open(message) {
    var url = createUrl(message);
    var link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.hidden = true;
    document.body.appendChild(link);
    link.click();
    link.remove();
    return url;
  }

  function labelFor(field) {
    if (field.id) {
      var label = document.querySelector('label[for="' + field.id.replace(/"/g, "\\\"") + '"]');
      if (label) return clean(label.textContent).replace(/\\s*\\*$/, "");
    }
    return clean(field.name || field.id || "Details");
  }

  function detailsFrom(form) {
    var details = [];
    new FormData(form).forEach(function (value, key) {
      if (key === "consent" || key === "privacyConsent" || !value) return;
      if (typeof File !== "undefined" && value instanceof File) {
        if (value.name) details.push({ label: "Attachment", value: value.name + " (please attach this file manually in WhatsApp)" });
        return;
      }
      var field = form.elements.namedItem(key);
      details.push({ label: field && field.nodeType === 1 ? labelFor(field) : key, value: value });
    });
    return details;
  }

  function statusFor(form) {
    var id = form.getAttribute("data-bam-status");
    return (id && document.getElementById(id)) || form.querySelector("[data-bam-form-status]");
  }

  function bindForm(form) {
    if (!form || form.dataset.bamWhatsappBound === "true") return;
    form.dataset.bamWhatsappBound = "true";
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (!form.reportValidity()) return;

      var subject = form.getAttribute("data-bam-subject") || "General enquiry";
      var message = createMessage(subject, detailsFrom(form));
      var url = open(message);
      var status = statusFor(form);

      if (status) {
        status.textContent = "WhatsApp opened with your enquiry draft. Review the details and press Send in WhatsApp. ";
        var fallback = document.createElement("a");
        fallback.href = url;
        fallback.target = "_blank";
        fallback.rel = "noopener noreferrer";
        fallback.textContent = "Open WhatsApp";
        status.appendChild(fallback);
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
      }
    });
  }

  function productMessage(name, category) {
    var details = [];
    if (category) details.push({ label: "Category", value: category });
    return createMessage("Product enquiry — " + clean(name || "Agricultural products"), details);
  }

  function createProductUrl(name, category) {
    return createUrl(productMessage(name, category));
  }

  function openProduct(name, category) {
    return open(productMessage(name, category));
  }

  window.BAMWhatsApp = {
    phone: PHONE,
    createMessage: createMessage,
    createUrl: createUrl,
    open: open,
    bindForm: bindForm,
    createProductUrl: createProductUrl,
    openProduct: openProduct
  };

  ready(function () {
    document.querySelectorAll("[data-bam-whatsapp-form]").forEach(bindForm);
    document.querySelectorAll("[data-bam-whatsapp-product]").forEach(function (link) {
      link.addEventListener("click", function () {
        var name = link.getAttribute("data-bam-product-name");
        var category = link.getAttribute("data-bam-product-category");
        if (!name) {
          var nameNode = document.getElementById("popupProductName");
          name = nameNode ? clean(nameNode.textContent) : "Agricultural products";
        }
        if (!category) {
          var categoryNode = document.getElementById("popupProductCategory");
          category = categoryNode ? clean(categoryNode.textContent) : "";
        }
        link.href = createProductUrl(name, category);
      });
    });
  });
})(window, document);
