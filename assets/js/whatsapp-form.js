/* Static-site enquiry handoff. The visitor reviews and sends the WhatsApp draft. */
(() => {
  "use strict";
  const BUSINESS_WHATSAPP = "917720912812";

  function openMessage(title, lines) {
    const message = ["Namaste Bhosale Agro Mart,", "", title, ...lines, "",
      "Please review this message and press Send in WhatsApp."].join("\n");
    window.location.assign("https://wa.me/" + BUSINESS_WHATSAPP + "?text=" + encodeURIComponent(message));
  }

  function openForm(form, title) {
    if (!form || !form.reportValidity()) return false;
    const lines = [];
    for (const [name, rawValue] of new FormData(form).entries()) {
      if (/consent|privacy/i.test(name)) continue;
      if (rawValue instanceof File) {
        if (rawValue.name) lines.push("Attachment: " + rawValue.name + " (please attach this file manually in WhatsApp)");
        continue;
      }
      const value = String(rawValue).trim();
      if (!value) continue;
      const field = form.elements.namedItem(name);
      const label = field && field.id
        ? form.querySelector('label[for="' + CSS.escape(field.id) + '"]')
        : null;
      const labelText = label ? label.textContent.replace(/[*:]/g, "").trim() : name;
      lines.push(labelText + ": " + value);
    }
    openMessage(title, lines);
    return true;
  }

  window.BAMWhatsApp = { openForm, openMessage };
})();
