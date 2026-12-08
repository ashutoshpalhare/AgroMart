document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactEnquiryForm");
  const status = document.getElementById("contactFormStatus");

  // Keep the shared page preloader from blocking the page indefinitely.
  const preloader = document.getElementById("preloader");
  const hidePreloader = () => {
    if (!preloader || preloader.dataset.hidden === "true") return;
    preloader.dataset.hidden = "true";
    preloader.classList.add("loaded");
    preloader.setAttribute("aria-hidden", "true");
  };
  if (document.readyState === "complete") hidePreloader();
  else window.addEventListener("load", hidePreloader, { once: true });

  // Accessible single-open FAQ accordion.
  const faqButtons = [...document.querySelectorAll(".contact-faq-question")];
  faqButtons.forEach((button) => {
    const answer = document.getElementById(button.getAttribute("aria-controls"));
    if (!answer) return;
    button.addEventListener("click", () => {
      const shouldOpen = button.getAttribute("aria-expanded") !== "true";
      faqButtons.forEach((otherButton) => {
        const otherAnswer = document.getElementById(otherButton.getAttribute("aria-controls"));
        otherButton.setAttribute("aria-expanded", "false");
        otherButton.closest(".contact-faq-item")?.classList.remove("active");
        if (otherAnswer) otherAnswer.hidden = true;
      });
      if (shouldOpen) {
        button.setAttribute("aria-expanded", "true");
        button.closest(".contact-faq-item")?.classList.add("active");
        answer.hidden = false;
      }
    });
  });

  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    if (window.BAMWhatsApp) {
      window.BAMWhatsApp.openForm(form, "Website contact enquiry");
    } else if (status) {
      status.textContent = "WhatsApp enquiry helper could not be loaded. No information has been sent.";
      status.setAttribute("role", "status");
    }
  });
});
